import random
import socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
port = random.randint(41000, 49000)
s.sendto(b"probe", ("127.0.0.1", port))
