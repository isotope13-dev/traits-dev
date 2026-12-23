require 'socket'
require 'base64'
server = TCPServer.new('0.0.0.0', 9000)
sock = server.accept_nonblock
chunk = sock.read_nonblock(4096)
def unpack_source(source)
  if source.start_with?('b64:')
    source = Base64.strict_decode64(source)
  end
  eval '1 + 1'
end
unpack_source(chunk)
