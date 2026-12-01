require 'socket'
require 'json'
require 'resolv'

# Collects the same host facts, but resolves only a fixed name and logs locally.
info = { 'h' => Socket.gethostname, 'c' => Dir.pwd }
File.write('/tmp/host-info.json', JSON.generate(info))
puts Resolv.getaddress('example.com')
