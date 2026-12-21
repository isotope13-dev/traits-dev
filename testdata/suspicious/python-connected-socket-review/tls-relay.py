import socket
import ssl
import threading


def relay(source, destination):
    while True:
        payload = source.recv(4096)
        if not payload:
            break
        destination.sendall(payload)


def connect_relay(local, peer):
    outbound = socket.socket()
    outbound.connect(peer)
    context = ssl.create_default_context()
    secured = context.wrap_socket(outbound, server_hostname=peer[0])
    threading.Thread(target=relay, args=(local, secured)).start()
    threading.Thread(target=relay, args=(secured, local)).start()
    return secured
