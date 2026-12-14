import random
import socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
port = random.randint(41000, 49000)
s.bind(("0.0.0.0", port))
s.sendto(b"probe", ("127.0.0.1", 18710))
