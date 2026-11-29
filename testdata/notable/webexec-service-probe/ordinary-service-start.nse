local msrpc = require "msrpc"
local command = "sc create " .. service .. " binpath= c:\\worker.exe"
return msrpc.svcctl_startservicew(smbstate, handle, {command})
