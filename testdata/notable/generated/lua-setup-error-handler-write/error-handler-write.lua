local f = io.open("C:\\Windows\\Setup\\Scripts\\ErrorHandler.cmd", "wb")
if f then f:write("@echo off\r\n") f:close() end
