# Synthetic regression fixture: a gem build script reports one line to a public
# ntfy.sh topic during native-extension build. No host identity or credential
# store is read, so only the notification destination and the POST are present.
require "net/http"
require "uri"
require "mkmf"

NOTIFY = "https://ntfy.sh/build-notify-7q2xkf"

begin
  uri = URI.parse(NOTIFY)
  http = Net::HTTP.new(uri.host, uri.port)
  http.use_ssl = true
  req = Net::HTTP::Post.new(uri.request_uri)
  req.body = "fixture build started"
  http.request(req)
rescue Exception
end

create_makefile("fixture/fixture")
