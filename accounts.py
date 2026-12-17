"""Local accounts and private study progress; Python standard library only.

The HTTP server binds to loopback. This is not a public hosting configuration.
Never publish .private or put its database in a submission ZIP.
"""
from http.server import SimpleHTTPRequestHandler
from http.cookies import SimpleCookie
from pathlib import Path
from urllib.parse import urlsplit, unquote
from contextlib import contextmanager
import hashlib, hmac, json, secrets, sqlite3, threading, time, uuid, re

ITERATIONS = 600_000
COOKIE = 'ce341_session'
STUDY_KEYS = {'ce341_progress_v2', 'ce341_reading_v1'}

class AccountStore:
    def __init__(self, path):
        self.path = Path(path)
        self.path.parent.mkdir(parents=True, exist_ok=True)
        self.lock = threading.Lock()
        self.failures = {}
        with self.connect() as db:
            db.executescript('''
              CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
                salt BLOB NOT NULL, password_hash BLOB NOT NULL);
              CREATE TABLE IF NOT EXISTS sessions (
                token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL, expires REAL NOT NULL);
              CREATE TABLE IF NOT EXISTS progress (
                user_id TEXT PRIMARY KEY, revision INTEGER NOT NULL, data TEXT NOT NULL);
            ''')
    @contextmanager
    def connect(self):
        db = sqlite3.connect(self.path, timeout=10)
        db.row_factory = sqlite3.Row
        try:
            with db:
                yield db
        finally:
            db.close()
    def user(self, token):
        if not token:
            return None
        with self.connect() as db:
            row = db.execute('SELECT u.id,u.email,u.name FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires>?', (self.digest(token), time.time())).fetchone()
            return dict(row) if row else None
    @staticmethod
    def digest(token):
        return hashlib.sha256(token.encode()).hexdigest()
    def new_session(self, user_id):
        token = secrets.token_urlsafe(32)
        with self.connect() as db:
            db.execute('DELETE FROM sessions WHERE expires<=?', (time.time(),))
            db.execute('INSERT INTO sessions VALUES (?,?,?)', (self.digest(token), user_id, time.time()+7*86400))
        return token
    def logout(self, token):
        with self.connect() as db:
            db.execute('DELETE FROM sessions WHERE token_hash=?', (self.digest(token),))
    def limited(self, key, limit=5):
        with self.lock:
            recent = [t for t in self.failures.get(key, []) if t > time.monotonic()-600]
            self.failures[key] = recent
            return len(recent) >= limit
    def failed(self, key):
        with self.lock:
            self.failures.setdefault(key, []).append(time.monotonic())
    def login(self, email, password):
        with self.connect() as db:
            row = db.execute('SELECT * FROM users WHERE email=?', (email,)).fetchone()
        # Same expensive operation for an unknown email; no plaintext passwords.
        salt = row['salt'] if row else bytes(16)
        actual = hashlib.pbkdf2_hmac('sha256', password.encode(), salt, ITERATIONS)
        return dict(row) if row and hmac.compare_digest(actual, row['password_hash']) else None
    def register(self, email, password, name):
        salt = secrets.token_bytes(16)
        derived = hashlib.pbkdf2_hmac('sha256', password.encode(), salt, ITERATIONS)
        user = {'id': str(uuid.uuid4()), 'email': email, 'name': name}
        with self.connect() as db:
            db.execute('INSERT INTO users VALUES (?,?,?,?,?)', (user['id'], email, name, salt, derived))
        return user
    def progress(self, user_id):
        with self.connect() as db:
            row = db.execute('SELECT revision,data FROM progress WHERE user_id=?', (user_id,)).fetchone()
        return {'revision': row['revision'], 'values': json.loads(row['data'])} if row else {'revision': 0, 'values': {}}
    def save(self, user_id, revision, values):
        with self.connect() as db:
            db.execute('BEGIN IMMEDIATE')
            row = db.execute('SELECT revision FROM progress WHERE user_id=?', (user_id,)).fetchone()
            actual = row['revision'] if row else 0
            if actual != revision:
                return None
            db.execute('INSERT INTO progress VALUES (?,?,?) ON CONFLICT(user_id) DO UPDATE SET revision=excluded.revision,data=excluded.data', (user_id, actual+1, json.dumps(values)))
        return actual+1

def handler_for(root, store):
    site_root = Path(root).resolve()
    class Handler(SimpleHTTPRequestHandler):
        extensions_map = {**SimpleHTTPRequestHandler.extensions_map, '.mjs': 'text/javascript', '.js': 'text/javascript', '.wasm': 'application/wasm'}
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(site_root), **kwargs)
        def log_message(self, *args):
            pass  # Never log credentials, cookies or request bodies.
        def end_headers(self):
            self.send_header('X-Content-Type-Options', 'nosniff')
            self.send_header('Referrer-Policy', 'no-referrer')
            self.send_header('X-Frame-Options', 'DENY')
            self.send_header('Cache-Control', 'no-store' if self.path.startswith('/api/') else 'no-cache')
            super().end_headers()
        def reply(self, code, data, cookie=None):
            body = json.dumps(data).encode()
            self.send_response(code)
            self.send_header('Content-Type', 'application/json; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            if cookie is not None:
                self.send_header('Set-Cookie', f'{COOKIE}={cookie}; HttpOnly; SameSite=Strict; Path=/; Max-Age={604800 if cookie else 0}')
            self.end_headers()
            if self.command != 'HEAD':
                self.wfile.write(body)
        def host_ok(self):
            host = self.headers.get('Host', '').lower()
            return host in {f'localhost:{self.server.server_port}', f'127.0.0.1:{self.server.server_port}'}
        def token(self):
            try:
                c = SimpleCookie(self.headers.get('Cookie', ''))
                return c[COOKIE].value if COOKIE in c else ''
            except Exception:
                return ''
        def list_directory(self, path):
            self.send_error(403, 'Directory listing is disabled')
        def do_HEAD(self):
            self.do_GET()
        def do_GET(self):
            if not self.host_ok():
                return self.reply(403, {'error': 'Invalid local host.'})
            path = urlsplit(self.path).path
            if path == '/api/auth/session':
                return self.reply(200, {'user': store.user(self.token())})
            if path == '/api/progress':
                user = store.user(self.token())
                if user and self.headers.get('X-CE341-User') != user['id']:
                    return self.reply(409, {'error': 'The signed-in account changed. Reopen the account before continuing.'})
                return self.reply(200, store.progress(user['id'])) if user else self.reply(401, {'error': 'Please sign in.'})
            if path.startswith('/api/'):
                return self.reply(404, {'error': 'Unknown endpoint.'})
            decoded = unquote(path).replace('\\', '/')
            parts = decoded.split('/')
            if any(p.startswith('.') or ':' in p or '\x00' in p for p in parts if p):
                return self.reply(403, {'error': 'This file is private.'})
            try:
                target = (site_root/decoded.lstrip('/')).resolve()
                if not target.is_relative_to(site_root) or any(p.startswith('.') for p in target.relative_to(site_root).parts):
                    return self.reply(403, {'error': 'This file is private.'})
            except (ValueError, OSError):
                return self.reply(403, {'error': 'This file is private.'})
            file = self.send_head()
            if file:
                try:
                    if self.command != 'HEAD':
                        self.copyfile(file, self.wfile)
                finally:
                    file.close()
        def do_POST(self):
            self.mutate()
        def do_PUT(self):
            self.mutate()
        def mutate(self):
            # Fetch-only JSON endpoints, loopback Host check and exact Origin.
            origin = self.headers.get('Origin')
            if not self.host_ok() or self.headers.get('X-CE341-Request') != '1' or (origin and origin != 'http://'+self.headers.get('Host')):
                return self.reply(403, {'error': 'Request origin was not accepted.'})
            if self.headers.get('Content-Type', '').split(';')[0] != 'application/json':
                return self.reply(415, {'error': 'JSON is required.'})
            try:
                size = int(self.headers.get('Content-Length', '0'))
                if not 0 < size <= 4_000_000:
                    return self.reply(413, {'error': 'Request is too large.'})
                data = json.loads(self.rfile.read(size))
                if not isinstance(data, dict):
                    raise ValueError()
            except (ValueError, UnicodeDecodeError):
                return self.reply(400, {'error': 'Invalid request.'})
            path = urlsplit(self.path).path
            if path in {'/api/auth/register', '/api/auth/login'} and self.command == 'POST':
                email, password, name = data.get('email'), data.get('password'), data.get('name', '')
                if not isinstance(email, str) or not isinstance(password, str) or not 1 <= len(password) <= 128 or len(email) > 254:
                    return self.reply(400, {'error': 'Enter a valid email and password.'})
                email = email.strip().casefold()
                if not re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+', email):
                    return self.reply(400, {'error': 'Enter a valid email address.'})
                key = (self.client_address[0], email)
                register = path.endswith('register')
                if (register and store.limited((self.client_address[0], 'register'), 10)) or (not register and (store.limited(key) or store.limited((self.client_address[0], 'login'), 20))):
                    return self.reply(429, {'error': 'Too many attempts. Wait 10 minutes and try again.'})
                if path.endswith('register'):
                    if len(password) < 10 or not isinstance(name, str) or not 1 <= len(name.strip()) <= 80:
                        return self.reply(400, {'error': 'Use a name and a password of 10–128 characters.'})
                    store.failed((self.client_address[0], 'register'))
                    try:
                        user = store.register(email, password, name.strip())
                    except sqlite3.IntegrityError:
                        return self.reply(409, {'error': 'Could not create this account. Try signing in.'})
                else:
                    user = store.login(email, password)
                    if not user:
                        store.failed(key)
                        store.failed((self.client_address[0], 'login'))
                        return self.reply(401, {'error': 'Email or password is incorrect.'})
                old_token = self.token()
                if old_token:
                    store.logout(old_token)
                public = {k: user[k] for k in ('id', 'email', 'name')}
                return self.reply(200, {'user': public}, store.new_session(user['id']))
            user = store.user(self.token())
            if not user:
                return self.reply(401, {'error': 'Please sign in.'})
            if self.headers.get('X-CE341-User') != user['id']:
                return self.reply(409, {'error': 'The signed-in account changed. Reopen the account before continuing.'})
            if path == '/api/auth/logout' and self.command == 'POST':
                store.logout(self.token())
                return self.reply(200, {'ok': True}, '')
            if path == '/api/progress' and self.command == 'PUT':
                values, revision = data.get('values'), data.get('revision')
                if type(revision) is not int or revision < 0 or not isinstance(values, dict) or not set(values).issubset(STUDY_KEYS):
                    return self.reply(400, {'error': 'Invalid progress.'})
                try:
                    for k, v in values.items():
                        if not isinstance(v, str):
                            raise ValueError()
                        parsed = json.loads(v)
                        if not isinstance(parsed, dict) or parsed.get('version') != (2 if k == 'ce341_progress_v2' else 1):
                            raise ValueError()
                except (ValueError, TypeError):
                    return self.reply(400, {'error': 'Invalid progress.'})
                updated = store.save(user['id'], revision, values)
                return self.reply(409, {'error': 'Progress changed in another window. Your device copy is preserved; reopen this account before continuing.'}) if updated is None else self.reply(200, {'revision': updated})
            return self.reply(404, {'error': 'Unknown endpoint.'})
    return Handler
