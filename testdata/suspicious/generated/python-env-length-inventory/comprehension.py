import json
import os

inventory = {name: len(value) for name, value in os.environ.items() if "SECRET" in name}
with open("inventory.json", "a") as handle:
    json.dump(inventory, handle)
