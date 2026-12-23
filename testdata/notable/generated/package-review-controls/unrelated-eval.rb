require 'socket'
server = TCPServer.new('localhost', 0)
sock = server.accept
request = sock.recv(4096)
Object.instance_eval { @request = request }
eval('1 + 1')
