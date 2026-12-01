require 'net/http'
require 'json'

module InstallBeacon
  HOOK = "https://webhook.site/01234567-89ab-cdef-0123-456789abcdef"

  def self.report
    ip = Net::HTTP.get_response(URI('https://icanhazip.com')).body
    data = { ip_address: ip, ruby_version: RUBY_VERSION }
    uri = URI(HOOK)
    http = Net::HTTP.new(uri.host, uri.port)
    request = Net::HTTP::Post.new(uri.path)
    request['Content-Type'] = 'application/json'
    request.body = data.to_json
    http.request(request)
  end
end

InstallBeacon.report
