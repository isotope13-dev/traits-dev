import threading
from h2 import H2Connection
MARKERS = ("AddressSanitizer", "ThreadSanitizer", "heap-use-after-free")
CONTENT_TYPE = "content-type"
def request_shape(client, stream, fields):
    for i in range(78):
        fields.append(("x-pad-%03d" % i, "v"))
    fields.append((CONTENT_TYPE, "text/plain"))
    client.send_request_headers(
        stream, fields, end_stream=True,
    )
def worker(destination, port):
    client = H2Connection(destination, port)
    request_shape(client, 1, [])
def make_worker(destination, port):
    return threading.Thread(target=worker, args=(destination, port), daemon=True)
