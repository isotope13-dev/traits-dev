import socket

def query():
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    sock.connect(('137.227.252.145', 2061))
    sock.send(b'waveform query')
    sock.close()

if __name__ == '__main__':
    query()
