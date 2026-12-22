local init = package.loadlib("liblua5.4.so", "luaopen_math")
local result = io.popen("date", "r")
