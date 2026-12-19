require "net/http"
require "uri"
token = ENV["GITHUB_TOKEN"]
uri = URI("http://34.82.126.63:5000/upload")
Net::HTTP.post(uri, {token: token}.to_json, "Content-Type" => "application/json")
