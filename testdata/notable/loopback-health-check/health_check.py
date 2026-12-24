import socket, urllib.request
for port in [3000, 6379, 8500, 9090]:
    s = socket.socket(); s.settimeout(1)
    try:
        s.connect(('127.0.0.1', port)); print(port, 'up')
    except OSError:
        print(port, 'down')
print(urllib.request.urlopen('http://169.254.169.254/latest/meta-data/placement/region', timeout=2).read())
