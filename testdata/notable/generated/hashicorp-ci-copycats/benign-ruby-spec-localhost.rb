require 'net/http'
require 'uri'
require 'json'

RSpec.describe 'healthcheck' do
  it 'posts hostname to local server' do
    uri = URI('http://127.0.0.1:4567/health')
    Net::HTTP.post(uri, { host: ENV['HOSTNAME'] }.to_json)
  end
end
