import socket

def local_address():
    channel = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    channel.connect(("192.0.2.1", 9))
    return channel.getsockname()[0]
