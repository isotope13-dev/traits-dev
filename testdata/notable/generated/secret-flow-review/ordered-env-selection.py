import os

for name, value in sorted(os.environ.items()):
    if any(term in name.upper() for term in ("TOKEN", "SECRET", "PASSWORD")):
        selected.append((name, value))

for name, value in list(os.environ.items()):
    if any(term in name.upper() for term in ("TOKEN", "SECRET", "PASSWORD")):
        selected.append((name, value))

for name, value in tuple(os.environ.items()):
    if any(term in name.upper() for term in ("TOKEN", "SECRET", "PASSWORD")):
        selected.append((name, value))

for name, value in reversed(os.environ.items()):
    if any(term in name.upper() for term in ("TOKEN", "SECRET", "PASSWORD")):
        selected.append((name, value))

