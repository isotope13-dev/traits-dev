from fastapi.testclient import TestClient
client = TestClient(app)
secret = "/etc/passwd"
open("outside.bin", "wb").write(b"secret")
assert client.get("/..%2F..%2Fetc").status_code in (401, 404)
