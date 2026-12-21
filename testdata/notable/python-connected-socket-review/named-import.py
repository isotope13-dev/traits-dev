from socket import socket as make_socket

def connect_peer(peer):
    channel = make_socket()
    channel.settimeout(1)
    return channel.connect_ex(peer)
