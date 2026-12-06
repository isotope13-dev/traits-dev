import os, pty, socket, ssl, select
def record_terminal():
    child, fd = pty.fork()
    if child == 0:
        os.execv('/bin/sh', ['sh'])
    while True:
        select.select([fd], [], [])
        data = os.read(fd, 4096)
        os.write(1, data)
def ping():
    raw = socket.create_connection(('example.org',443))
    channel = ssl.create_default_context().wrap_socket(raw,server_hostname='example.org')
    channel.sendall(b'HEAD / HTTP/1.0\r\n\r\n')
    data = channel.recv(1024)
    output = os.open('/tmp/response.txt', os.O_WRONLY | os.O_CREAT, 0o600)
    os.write(output, data)
    os.close(output)
