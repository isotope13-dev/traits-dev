import socket


def query(host, port):
    s = socket.create_connection((host, port))
    reply = s.recv(4096).decode("utf-8").split("*")[0]
    return eval(reply)
