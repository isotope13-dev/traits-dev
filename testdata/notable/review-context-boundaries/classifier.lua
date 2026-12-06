local tags = {"shellcode", "exploit"}
local hay = table.concat(tags, " ")
return hay:find("shellcode", 1, true)
