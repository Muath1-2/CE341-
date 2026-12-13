"""Real HTTP smoke tests; browser opening is disabled or replaced with a failure stub."""
import subprocess,sys,socket,time,unittest,urllib.request
from pathlib import Path
SCRIPT=Path(__file__).resolve().parents[1]/'serve.py'

class LauncherTest(unittest.TestCase):
    def check_server(self,fail_browser):
        with socket.socket() as sock:
            sock.bind(('127.0.0.1',0));port=sock.getsockname()[1]
        code="import runpy,sys,webbrowser; "
        if fail_browser:
            code+="webbrowser.open=lambda *a,**k: (_ for _ in ()).throw(OSError('Access denied (test)')); "
        args=[str(SCRIPT),'--port',str(port)]+([] if fail_browser else ['--no-browser'])
        code+=f'sys.argv={args!r}; runpy.run_path({str(SCRIPT)!r},run_name="__main__")'
        p=subprocess.Popen([sys.executable,'-u','-c',code],stdout=subprocess.PIPE,stderr=subprocess.PIPE)
        try:
            for _ in range(60):
                try:
                    with urllib.request.urlopen(f'http://127.0.0.1:{port}/',timeout=.3) as response:
                        self.assertEqual(response.status,200);self.assertIn(b'CE341 Study Tutor',response.read());break
                except OSError:
                    if p.poll() is not None:self.fail('Server exited before accepting HTTP')
                    time.sleep(.05)
            else:self.fail('Server did not accept HTTP')
        finally:
            p.terminate();out,err=p.communicate(timeout=5)
        if fail_browser:self.assertIn(b'The server is still running',out)
    def test_no_browser(self):self.check_server(False)
    def test_browser_access_denied(self):self.check_server(True)

if __name__=='__main__':unittest.main()
