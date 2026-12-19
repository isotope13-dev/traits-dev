import re
target = "http://localhost:8092"
m = re.match(r"HTTP/\d\.\d\s+(\d{3})", "HTTP/1.1 400")
print(target, m)
