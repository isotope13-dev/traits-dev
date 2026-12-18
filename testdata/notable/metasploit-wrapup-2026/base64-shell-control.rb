# frozen_string_literal: true
require 'base64'
class ReportUploader < Msf::Auxiliary
  include Msf::Exploit::Remote::HttpClient
  def run
    data = Base64.strict_encode64('report-body')
    command = "printf %s #{data}|base64 -d|cat"
    send_request_cgi('method' => 'POST', 'uri' => '/api/report', 'vars_post' => {'payload' => command})
  end
end
