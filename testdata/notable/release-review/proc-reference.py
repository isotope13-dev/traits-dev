case = {"tool": "Read", "file_path": "/proc/2357/mem"}
assert classify(case) == "deny"
