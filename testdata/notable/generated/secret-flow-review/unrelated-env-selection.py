import os
for name, value in sorted(os.environ.items()):
    if any(term in other.upper() for term in ("TOKEN", "SECRET")):
        selected.append((name, value))
