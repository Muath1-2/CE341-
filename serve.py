"""Optional cross-platform Python 3 launcher. Windows users can use Start-local.cmd."""
from http.server import ThreadingHTTPServer
from pathlib import Path
import argparse,os,webbrowser,errno,socket
from accounts import AccountStore,handler_for

class LocalServer(ThreadingHTTPServer):
    allow_reuse_address=False
    def server_bind(self):
        if hasattr(socket,'SO_EXCLUSIVEADDRUSE'):
            self.socket.setsockopt(socket.SOL_SOCKET,socket.SO_EXCLUSIVEADDRUSE,1)
        super().server_bind()

def main():
    parser=argparse.ArgumentParser(description='CE341 local server')
    parser.add_argument('--port',type=int,default=8341)
    parser.add_argument('--no-browser',action='store_true')
    parser.add_argument('--database',type=Path,default=None,help='Private account database (never publish it)')
    args=parser.parse_args()
    if not 1 <= args.port <= 65535:
        parser.error('--port must be between 1 and 65535')
    root=Path(__file__).resolve().parent
    os.chdir(root)
    store=AccountStore(args.database or root/'.private'/'accounts.sqlite3')
    try:
        server=LocalServer(('127.0.0.1',args.port),handler_for(root,store))
    except OSError as error:
        if error.errno in {errno.EADDRINUSE,10048}:
            print(f'Port {args.port} is already in use. Open the existing server or choose another port.',flush=True)
        elif error.errno in {errno.EACCES,10013}:
            print(f'Access denied: Windows blocked binding to local port {args.port}. Choose another permitted port.',flush=True)
        else:
            print(f'Cannot start local port {args.port}: {error}',flush=True)
        return 1
    url=f'http://localhost:{args.port}'
    print(f'CE341 Study Tutor: {url} (Ctrl+C to stop)',flush=True)
    print(f'CE341 server process ID: {os.getpid()}',flush=True)
    with server:
        if not args.no_browser:
            try:
                if not webbrowser.open(url):
                    print(f'Open {url} manually. The server is still running.',flush=True)
            except (OSError,webbrowser.Error) as error:
                print(f'Could not open the browser: {error}. Open {url} manually. The server is still running.',flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
    return 0

if __name__=='__main__':
    raise SystemExit(main())
