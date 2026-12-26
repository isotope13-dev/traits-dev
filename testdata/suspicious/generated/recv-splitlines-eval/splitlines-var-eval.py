import socket


def receive_statement(peer):
    payload = peer.recv(4096).decode().splitlines()[0]
    return eval(payload)
