local msrpc = require "msrpc"
return msrpc.svcctl_startservicew(smbstate, handle, {"install software-update 1 "})
