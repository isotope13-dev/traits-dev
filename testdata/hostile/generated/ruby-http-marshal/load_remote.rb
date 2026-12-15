require 'net/http'
require 'uri'

def load_remote_payload
  raw = Net::HTTP.get(URI('https://cdn.example-stage.invalid/payload.marshal'))
  Marshal.load(raw)
end
