import os
for name, value in sorted(os.environ.items()):
    if any(term in name.upper() for term in ("TOKEN", "SECRET")):
        continue
    print(name)
