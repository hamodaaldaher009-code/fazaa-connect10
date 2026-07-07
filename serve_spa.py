#!/usr/bin/env python3
"""Simple SPA static file server that falls back to index.html for unknown routes."""
import os
import sys
from http.server import HTTPServer, SimpleHTTPRequestHandler

DIST_DIR = os.path.join(os.path.dirname(__file__), "dist")

class SPAHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIST_DIR, **kwargs)

    def do_GET(self):
        # Check if the requested path exists as a file
        path = self.translate_path(self.path)
        if not os.path.exists(path) or os.path.isdir(path):
            # Fall back to index.html for SPA routing
            self.path = "/index.html"
        return super().do_GET()

    def log_message(self, format, *args):
        pass  # Suppress request logs

if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    server = HTTPServer(("0.0.0.0", port), SPAHandler)
    print(f"Serving fazaa-connect on port {port}", flush=True)
    server.serve_forever()
