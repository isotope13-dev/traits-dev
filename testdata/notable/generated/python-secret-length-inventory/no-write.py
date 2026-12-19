import os
lengths = {name: len(entry) for name, entry in os.environ.items() if "SECRET" in name}
print(lengths)
