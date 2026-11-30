local ffi = require("ffi")
ffi.cdef[[ void* VirtualAlloc(void*, size_t, uint32_t, uint32_t); ]]
-- Reserve and commit one executable, writable page; no payload is copied here.
local mem = ffi.C["VirtualAlloc"](nil, 10, (12288), (64))
return mem
