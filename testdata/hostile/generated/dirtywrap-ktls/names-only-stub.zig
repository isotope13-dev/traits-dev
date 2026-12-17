// inert name-only stub: constants and paths, no payload and no logic
const std = @import("std");
const linux = std.os.linux;
const SOL_TLS = 282;
const TCP_ULP = 31;
const TLS_TX = 1;
const target = "/bin/su";
const spliced = linux.syscall6(.splice, 0, 0, 0, 0, 0, 0);
