import threading
from h2 import H2Connection
MARKERS = ("AddressSanitizer", "ThreadSanitizer", "heap-use-after-free")
CONTENT_TYPE = "content-type"
def upload():
    client = H2Connection("qa.example", 8080)
    fields = [(CONTENT_TYPE, "text/plain")]
    for i in range(2):
        fields.append(("x-probe-%03d" % i, "v"))
    client.send_request_headers(1, fields, end_stream=False); trace(end_stream=True)
    client.send_data(1, b"test", end_stream=True)
threading.Thread(target=upload, daemon=True).start()
