from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import ssl
from urllib.parse import parse_qs, quote, urlparse
from urllib.request import Request, urlopen


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/chart":
            self.proxy_chart(parsed.query)
            return
        super().do_GET()

    def proxy_chart(self, query):
        params = parse_qs(query)
        symbol = params.get("symbol", [""])[0].strip()
        if not symbol:
            self.send_error(400, "Missing symbol")
            return

        range_value = params.get("range", ["10d"])[0]
        interval = params.get("interval", ["1d"])[0]
        url = (
            "https://query1.finance.yahoo.com/v8/finance/chart/"
            f"{quote(symbol)}?range={quote(range_value)}&interval={quote(interval)}"
        )
        request = Request(url, headers={"User-Agent": "Mozilla/5.0"})
        try:
            with urlopen(request, timeout=12, context=ssl._create_unverified_context()) as response:
                payload = response.read()
        except Exception as exc:
            self.send_error(502, f"Quote proxy failed: {exc}")
            return

        self.send_response(200)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "public, max-age=30")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", 4173), Handler)
    print("Serving on http://127.0.0.1:4173")
    server.serve_forever()
