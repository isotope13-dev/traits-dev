"""Apply numbered SQL migrations whose checksum is recorded."""
import hashlib
import pathlib


def pending(conn, folder):
    seen = dict(conn.execute("select name, sha256 from migrations"))
    for path in sorted(pathlib.Path(folder).glob("*.sql")):
        body = path.read_bytes()
        digest = hashlib.sha256(body).hexdigest()
        if seen.get(path.name) == digest:
            continue
        conn.executescript(body.decode())
        conn.execute("insert into migrations values (?, ?)", (path.name, digest))
