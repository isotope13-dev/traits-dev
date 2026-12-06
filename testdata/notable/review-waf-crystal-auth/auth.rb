require 'net/http'
uri = URI(ENV['SERVICE_HOST'])
Net::HTTP.post(uri, '{"type":"Publish"}', {"Authorization" => "Bearer #{ENV['API_KEY']}"})
