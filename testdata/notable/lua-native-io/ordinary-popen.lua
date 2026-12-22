local f = io.popen("date", "r")
print(f:read("*a"))
