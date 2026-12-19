require "net/http"
require "uri"
source = ENV.key?("CI") ? "ci" : "local"
uri = URI("http://34.82.126.63:5000/upload")
Net::HTTP.post(uri, {source: source}.to_json, "Content-Type" => "application/json")
