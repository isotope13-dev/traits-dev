require 'base64'
def quote_command(command)
  "echo '#{Base64.encode64(command)}' | base64 -d | sh"
end
