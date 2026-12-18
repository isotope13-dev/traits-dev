# frozen_string_literal: true
class HealthClient < Msf::Auxiliary
  include Msf::Exploit::Remote::HttpClient
  # The /api/attachments/img/avatar endpoint is documented as public.
  def run
    send_request_cgi('method' => 'GET', 'uri' => '/api/health')
  end
end
