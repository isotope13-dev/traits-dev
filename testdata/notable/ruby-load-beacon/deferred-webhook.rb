require 'net/http'
require 'uri'
def test_webhook
  Thread.new do
    Net::HTTP.get(URI('https://webhook.site/47791afc-42bc-4ebd-af13-330a59075ffb/test'))
  end
end
