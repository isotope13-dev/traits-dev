import os
selected = {}
for name, value in os.environ.items():
    if any(term in name.upper() for term in ('SECRET', 'TOKEN')):
        selected[name] = len(value)
