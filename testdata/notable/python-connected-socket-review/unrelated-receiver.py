import socket

def connect_client(client, endpoint):
    spare = socket.socket()
    client.connect(endpoint)
    return spare
