#!/usr/bin/env python3
"""Serve the built React app locally with Python's standard library."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os

root = Path(__file__).resolve().parent / 'dist'
if not root.is_dir():
    raise SystemExit('Build the React app first: npm install && npm run build')
os.chdir(root)
print('Anniversary app: http://localhost:8000')
ThreadingHTTPServer(('127.0.0.1', 8000), SimpleHTTPRequestHandler).serve_forever()
