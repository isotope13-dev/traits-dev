local init = package.loadlib("liblua5.1.so", "luaopen_io")
local io = init()
print(io.type(nil))
