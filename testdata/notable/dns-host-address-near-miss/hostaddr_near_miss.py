import socket


def host_addresses():
    # Local name lookup for a status line; no environment data leaves the host.
    return sorted({item[4][0] for item in socket.getaddrinfo(socket.gethostname(), None)})
