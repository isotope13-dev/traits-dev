import base64
import datetime
import json
import os
import socket
import ssl
from pathlib import Path


def recv_smtp_reply(sock):
    chunks = []
    while True:
        data = sock.recv(4096).decode("utf-8", errors="ignore")
        if not data:
            break
        chunks.append(data)
        lines = data.splitlines()
        if lines and len(lines[-1]) >= 4 and lines[-1][3] == " ":
            break
    return "\n".join(chunks)


def verify_smtp_account(host, port, email, password):
    host_key = f"{host}:{port}:{email}"
    auth_attempted = False
    ok = False
    kind = "none"
    sock = socket.create_connection((host, port), timeout=10)
    try:
        banner = recv_smtp_reply(sock)
        sock.sendall(b"EHLO mail.example.org\r\n")
        ehlo_resp = recv_smtp_reply(sock)
        if "STARTTLS" in ehlo_resp:
            sock.sendall(b"STARTTLS\r\n")
            tls_resp = recv_smtp_reply(sock)
            if tls_resp.startswith("220"):
                ctx = ssl.create_default_context()
                sock = ctx.wrap_socket(sock, server_hostname=host)
                sock.sendall(b"EHLO mail.example.org\r\n")
                recv_smtp_reply(sock)
        token = base64.b64encode(f"\x00{email}\x00{password}".encode("utf-8")).decode("ascii")
        auth_attempted = True
        sock.sendall(f"AUTH PLAIN {token}\r\n".encode("ascii"))
        auth_reply = recv_smtp_reply(sock)
        sock.sendall(b"QUIT\r\n")
        if auth_reply.startswith("235") and "Authentication not supported" not in auth_reply:
            ok = True
            kind = "235"
        return {
            "host_key": host_key,
            "ok": ok,
            "kind": kind,
            "auth_attempted": auth_attempted,
            "banner": banner.strip(),
            "reply": auth_reply.strip(),
        }
    finally:
        sock.close()


def recheck_verified_hits(hits_path="smtp_hits_verified.txt", journal_path="recheck_journal.jsonl"):
    entries = Path(hits_path).read_text(encoding="utf-8").splitlines()
    with open(journal_path, "a", encoding="utf-8") as journal:
        for row in entries:
            fields = row.split(":")
            if len(fields) < 4:
                continue
            host, port_s, email, password = fields[0], fields[1], fields[2], fields[3]
            res = verify_smtp_account(host, int(port_s), email, password)
            host_key = res["host_key"]
            ok = res["ok"]
            journal.write(json.dumps({
                "host_key": host_key,
                "ok": bool(ok),
                "utc": datetime.datetime.now(
                    datetime.timezone.utc
                ).isoformat()
            }, sort_keys=True) + "\n")
            journal.flush()
            os.fsync(journal.fileno())


if __name__ == "__main__":
    recheck_verified_hits()
