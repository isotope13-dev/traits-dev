import socket


def receive_command(peer):
    payload = peer.recv(4096).decode("utf-8").rstrip()
    return eval(payload)
