"""Real loopback HTTP, SQLite, passwords, cookie sessions and per-user isolation."""
import hashlib,json,sqlite3,sys,tempfile,threading,unittest,urllib.request,urllib.error,http.cookiejar
from pathlib import Path
from http.server import ThreadingHTTPServer
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
from accounts import AccountStore,handler_for,ITERATIONS

class Browser:
    def __init__(self,url):
        self.url=url;self.user=None;self.jar=http.cookiejar.CookieJar()
        self.open=urllib.request.build_opener(urllib.request.HTTPCookieProcessor(self.jar))
    def call(self,path,method='GET',body=None,headers=None):
        h={'Content-Type':'application/json','X-CE341-Request':'1'}
        if self.user:h['X-CE341-User']=self.user['id']
        h.update(headers or {})
        request=urllib.request.Request(self.url+path,data=None if body is None else json.dumps(body).encode(),method=method,headers=h)
        try:r=self.open.open(request,timeout=10)
        except urllib.error.HTTPError as error:r=error
        raw=r.read();data=json.loads(raw) if 'application/json' in r.headers.get('Content-Type','') else raw
        if r.status==200 and isinstance(data,dict) and path.startswith('/api/auth/') and 'user' in data:self.user=data['user']
        return r.status,data,r.headers
    def register(self,email='alice@example.test',name='Alice',password='Study-password-341'):
        return self.call('/api/auth/register','POST',dict(email=email,name=name,password=password))

class AccountsHTTPTest(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory(prefix='ce341-auth-test-')
        self.path=Path(self.temp.name)/'private.sqlite3';self.store=AccountStore(self.path)
        self.server=ThreadingHTTPServer(('127.0.0.1',0),handler_for(ROOT,self.store))
        self.thread=threading.Thread(target=self.server.serve_forever,daemon=True);self.thread.start()
        self.url=f'http://127.0.0.1:{self.server.server_port}'
        self.a=Browser(self.url);self.b=Browser(self.url)
    def tearDown(self):
        self.server.shutdown();self.server.server_close();self.thread.join();self.temp.cleanup()
    def test_registration_password_hash_and_login(self):
        status,data,headers=self.a.register(email='Alice@EXAMPLE.test');self.assertEqual(status,200)
        self.assertEqual(data['user']['email'],'alice@example.test')
        self.assertIn('HttpOnly',headers['Set-Cookie']);self.assertIn('SameSite=Strict',headers['Set-Cookie']);self.assertIn('Max-Age=604800',headers['Set-Cookie'])
        self.assertNotIn('password',json.dumps(data));self.assertNotIn('password_hash',json.dumps(data))
        with self.store.connect() as db:row=db.execute('SELECT * FROM users').fetchone()
        self.assertEqual(len(row['salt']),16);self.assertNotEqual(row['password_hash'],b'Study-password-341')
        self.assertEqual(row['password_hash'],hashlib.pbkdf2_hmac('sha256',b'Study-password-341',row['salt'],ITERATIONS))
        self.assertEqual(self.b.call('/api/auth/login','POST',dict(email='alice@example.test',password='wrong'))[0],401)
        self.assertEqual(self.b.call('/api/auth/login','POST',dict(email='alice@example.test',password='Study-password-341'))[0],200)
        self.assertEqual(self.b.user,self.a.user)
    def test_separate_accounts_and_stale_tab_identity_guard(self):
        self.a.register();self.b.register('bob@example.test','Bob')
        values={'ce341_progress_v2':json.dumps(dict(version=2,attempts=[],quizzes=[])), 'ce341_reading_v1':json.dumps(dict(version=1,files={'materials/chapter-1.pdf':dict(lastPage=12,visited=[1,12])}))}
        self.assertEqual(self.a.call('/api/progress','PUT',dict(revision=0,values=values))[0],200)
        self.assertEqual(self.a.call('/api/progress')[1]['values'],values)
        self.assertEqual(self.b.call('/api/progress')[1],dict(revision=0,values={}))
        for method,body in [('GET',None),('PUT',dict(revision=0,values=values))]:
            self.assertEqual(self.b.call('/api/progress',method,body,{'X-CE341-User':self.a.user['id']})[0],409)
        self.assertEqual(self.b.call('/api/auth/logout','POST',{}, {'X-CE341-User':self.a.user['id']})[0],409)
        self.assertEqual(self.b.call('/api/progress')[1]['values'],{})
    def test_logout_invalidates_session_and_progress_requires_authentication(self):
        self.assertEqual(self.a.call('/api/progress')[0],401);self.a.register()
        token=next(iter(self.a.jar)).value;self.assertIsNotNone(self.store.user(token))
        self.assertEqual(self.a.call('/api/auth/logout','POST',{})[0],200)
        self.assertIsNone(self.store.user(token));self.assertEqual(self.a.call('/api/auth/session')[1]['user'],None)
        self.assertEqual(self.a.call('/api/progress')[0],401)
    def test_data_and_session_survive_reopening_database(self):
        self.a.register();token=next(iter(self.a.jar)).value
        values={'ce341_progress_v2':json.dumps(dict(version=2,attempts=[],quizzes=[]))}
        self.a.call('/api/progress','PUT',dict(revision=0,values=values))
        reopened=AccountStore(self.path);self.assertEqual(reopened.user(token),self.a.user)
        self.assertEqual(reopened.progress(self.a.user['id']),dict(revision=1,values=values))
    def test_conflicting_updates_do_not_overwrite_saved_progress(self):
        self.a.register();first={'ce341_progress_v2':'{"version":2,"attempts":[],"quizzes":[]}'}
        self.assertEqual(self.a.call('/api/progress','PUT',dict(revision=0,values=first))[0],200)
        self.assertEqual(self.a.call('/api/progress','PUT',dict(revision=0,values={}))[0],409)
        self.assertEqual(self.a.call('/api/progress')[1]['values'],first)
    def test_invalid_input_origin_host_and_progress_are_rejected(self):
        self.assertEqual(self.a.register(password='short')[0],400)
        self.assertEqual(self.a.register(email='bad')[0],400)
        self.assertEqual(self.a.register()[0],200)
        self.assertEqual(self.b.register()[0],409)
        for headers in [{'Origin':'https://evil.example'},{'Host':'evil.example'},{'X-CE341-Request':''}]:
            self.assertEqual(self.a.call('/api/progress','PUT',dict(revision=0,values={}),headers)[0],403)
        for values in [{'password':'secret'},{'ce341_progress_v2':{}},{'ce341_progress_v2':'not json'},{'ce341_progress_v2':'{"version":99}'}]:
            self.assertEqual(self.a.call('/api/progress','PUT',dict(revision=0,values=values))[0],400)
        self.assertEqual(self.a.call('/api/progress')[1]['revision'],0)
    def test_login_rate_limit_and_expired_session(self):
        self.a.register();token=next(iter(self.a.jar)).value
        for _ in range(5):self.assertEqual(self.b.call('/api/auth/login','POST',dict(email='alice@example.test',password='wrong'))[0],401)
        self.assertEqual(self.b.call('/api/auth/login','POST',dict(email='alice@example.test',password='Study-password-341'))[0],429)
        with self.store.connect() as db:db.execute('UPDATE sessions SET expires=0')
        self.assertIsNone(self.store.user(token));self.assertEqual(self.a.call('/api/progress')[0],401)
    def test_private_paths_and_directory_listing_are_not_served(self):
        for path in ['/.private/accounts.sqlite3','/.git/config','/%2e%2e/secret','/index.html::$DATA','/%00','/materials/']:
            self.assertEqual(self.a.call(path)[0],403,path)
        for path in ['/','/bootstrap.js','/account.js','/materials/chapter-1.pdf']:
            code,body,headers=self.a.call(path,'HEAD');self.assertEqual(code,200,path);self.assertEqual(body,b'');self.assertEqual(headers['X-Content-Type-Options'],'nosniff')

if __name__=='__main__':unittest.main()
