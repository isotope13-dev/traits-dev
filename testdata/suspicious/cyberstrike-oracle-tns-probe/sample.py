import socket, struct, sys, binascii

def pkt(cmd=b"version"):
    cd = b"(CONNECT_DATA=(COMMAND=%s))" % cmd
    body = struct.pack(">HHHHHHHHI",
        0x0139, 0x012c, 0x0000, 0x0800, 0x7fff, 0x7f08,
        len(cd), 8 + 20, 0x00000000)
    total = 8 + len(body) + len(cd)
    hdr = struct.pack(">HHBBH", total, 0, 1, 0, 0)
    return hdr + body + cd

def runs(data):
    out, cur = [], b""
    for b in data:
        if 32 <= b < 127:
            cur += bytes([b])
        else:
            if len(cur) >= 4: out.append(cur.decode())
            cur = b""
    if len(cur) >= 4: out.append(cur.decode())
    return out

for target in sys.argv[1:]:
    host, port = target.split(":")
    try:
        s = socket.create_connection((host, int(port)), 5); s.settimeout(8)
        s.sendall(pkt()); data = s.recv(4096); s.close()
        print("== %s len=%d" % (target, len(data)))
        for r in runs(data)[:12]: print("  ", r)
        print("  HEX:", binascii.hexlify(data[:80]).decode())
    except Exception as e:
        print("== %s ERROR %s" % (target, e))
