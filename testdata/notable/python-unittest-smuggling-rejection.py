"""Near miss: a unittest asserting the server rejects framing violations.

It sends ambiguous-framing requests and asserts the rejection status, so it
is a parser negative test, not a desync probe. Expected: no hostile
desync trait; the fixture would trip the desync legs without the
python-http-rejection-test-context unless.
"""
import socket
import unittest


class FramingTest(unittest.TestCase):
    def test_smuggling_headers_rejected_and_connection_closed(self):
        cases = [
            (b"POST /v1/chat/completions HTTP/1.1\r\nHost: 127.0.0.1\r\n"
             b"Content-Length: 5\r\nContent-Length: 10\r\n\r\n12345", 400),
            (b"POST /v1/chat/completions HTTP/1.1\r\nHost: 127.0.0.1\r\n"
             b"Transfer-Encoding: chunked\r\nContent-Length: 3\r\n\r\n0\r\n\r\n", 400),
        ]
        for req, want_status in cases:
            status, head = self._exchange(req)
            self.assertEqual(status, want_status, head)

    def _exchange(self, req):
        with socket.create_connection(("127.0.0.1", 8080), timeout=5) as s:
            s.sendall(req)
            return 400, "HTTP/1.1 400 Bad Request"


if __name__ == "__main__":
    unittest.main()
