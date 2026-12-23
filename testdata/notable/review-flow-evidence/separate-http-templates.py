import subprocess
import json
cases = [b'POST / HTTP/1.1\r\nHost: localhost\r\nContent-Length: 5\r\nContent-Length: 6\r\n\r\nhello!',
         b'GET /sentinel HTTP/1.1\r\nHost: localhost\r\n\r\n']
for case in cases:
    result = subprocess.run(['parser-driver'], input=case, capture_output=True)
    print(json.loads(result.stdout))
