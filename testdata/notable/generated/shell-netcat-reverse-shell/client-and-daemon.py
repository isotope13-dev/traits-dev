#!/usr/bin/env python3
import socket,subprocess,os,pty
s=socket.socket(socket.AF_INET,socket.SOCK_STREAM)
s.connect(("192.0.2.1",4444))
s.sendall(b"ping")
print(s.recv(64))
subprocess.call(["/bin/sh","-c","true"])
import os
fd=os.open(os.devnull,os.O_RDWR)
for n in (0,1,2):
    os.dup2(fd,n)
