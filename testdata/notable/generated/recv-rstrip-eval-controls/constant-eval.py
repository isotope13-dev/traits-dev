import socket


def receive_data(peer):
    data = peer.recv(4096).decode().rstrip()
    return eval("2 + 2"), data
