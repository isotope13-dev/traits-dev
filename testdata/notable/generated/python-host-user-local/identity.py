import os, platform

d = {"host": platform.node(), "user": os.environ.get("USER") or os.environ.get("USERNAME", "")}
print(d)
