import socket, threading

HOST = "staging.example.org"
PORT = 80
RESULTS = []

def check(path):
    s = socket.create_connection((HOST, PORT), timeout=5)
    s.sendall(f"GET {path} HTTP/1.1\r\nHost: {HOST}\r\nConnection: close\r\n\r\n".encode())
    RESULTS.append(s.recv(256))
    s.close()

threads = [threading.Thread(target=check, args=(f"/health?n={i}",)) for i in range(4)]
for t in threads:
    t.start()
for t in threads:
    t.join()
print(len(RESULTS), "responses")
