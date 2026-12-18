def request(s, payload):
    s.recv(256)
    s.sendall(payload)
