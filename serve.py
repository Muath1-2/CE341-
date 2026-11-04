"""Optional cross-platform Python 3 launcher. Windows users can use Start-local.cmd."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os,webbrowser
os.chdir(Path(__file__).resolve().parent)
SimpleHTTPRequestHandler.extensions_map.update({'.mjs':'text/javascript','.js':'text/javascript','.wasm':'application/wasm'})
server=ThreadingHTTPServer(('127.0.0.1',8341),SimpleHTTPRequestHandler)
print('CE341 Study Tutor: http://localhost:8341 (Ctrl+C to stop)')
webbrowser.open('http://localhost:8341')
server.serve_forever()
