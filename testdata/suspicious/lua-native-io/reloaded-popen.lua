local init = package.loadlib("liblua5.4.so", "luaopen_io")
local io = init()
local result = io.popen("id", "r")
