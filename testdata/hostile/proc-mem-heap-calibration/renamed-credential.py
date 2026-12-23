import os, socket, struct
pid = 123
fd = os.open(f"/proc/{pid}/mem", os.O_RDONLY)
base = os.pread(fd, 8, 0x400000)
credential = '"service_42":opaque-credential'
callback = struct.pack("<Q", 0x4141414141414141)
s = socket.socket()
s.connect(("127.0.0.1", 8080))
s.sendall(b"GET / HTTP/1.1\r\nAuthorization: " + credential.encode() + callback)
