local ffi = require("ffi")
local bit = require("bit")
local function mask(x) return bit.band(x, 0xff) end
return mask
