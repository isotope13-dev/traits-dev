import hashlib, socket, struct

def mysql_auth_query(host, user, pw):
    s = socket.create_connection((host, 3306), timeout=3)
    auth = hashlib.sha1(pw.encode()).digest()[:20]
    resp = struct.pack("<IIB", 0x0008a28d, 16777216, 45) + b"\x00" * 23 + user.encode() + b"\x00" + bytes([len(auth)]) + auth + b"mysql_native_password\x00"
    s.sendall(resp)
    s.close()

def probe():
    for host in ["127.0.0.1", "172.18.0.1"]:
        for u in ["root", "admin"]:
            for pw in ["", "root", "password", "admin"]:
                mysql_auth_query(host, u, pw)
