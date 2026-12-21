import socket as sockets

def connect_local(path):
    channel = sockets.socket(sockets.AF_UNIX, sockets.SOCK_STREAM)
    channel.connect(path)
    return channel
