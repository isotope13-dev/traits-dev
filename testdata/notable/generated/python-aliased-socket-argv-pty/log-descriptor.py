import socket as k, os, pty
c = k.create_connection(("203.0.113.9", 4242))
c.sendall(b"ready")
log = open("/var/log/session.log", "ab")
for f in range(3):
    os.dup2(log.fileno(), f)
pty.spawn(["/bin/bash", "-l"])
