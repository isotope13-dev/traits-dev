require 'net/http'
require 'json'

HOOK = "https://webhook.site/01234567-89ab-cdef-0123-456789abcdef"
uri = URI(HOOK)
payload = { status: 'ok' }
request = Net::HTTP::Post.new(uri.path)
request['Content-Type'] = 'application/json'
request.body = payload.to_json
Net::HTTP.new(uri.host, uri.port).request(request)
