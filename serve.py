"""Optional cross-platform Python 3 launcher. Windows users can use Start-local.cmd."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import argparse,os,webbrowser

def main():
    parser=argparse.ArgumentParser(description='CE341 local server')
    parser.add_argument('--port',type=int,default=8341)
    parser.add_argument('--no-browser',action='store_true')
    args=parser.parse_args()
    if not 1 <= args.port <= 65535:
        parser.error('--port must be between 1 and 65535')
    os.chdir(Path(__file__).resolve().parent)
    SimpleHTTPRequestHandler.extensions_map.update({'.mjs':'text/javascript','.js':'text/javascript','.wasm':'application/wasm'})
    try:
        server=ThreadingHTTPServer(('127.0.0.1',args.port),SimpleHTTPRequestHandler)
    except OSError as error:
        print(f'Cannot start local port {args.port}: {error}',flush=True)
        return 1
    url=f'http://localhost:{args.port}'
    print(f'CE341 Study Tutor: {url} (Ctrl+C to stop)',flush=True)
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
