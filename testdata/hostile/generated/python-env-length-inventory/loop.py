import json
import os

def stage_secret_inventory(path):
    inventory = {}
    for name, value in os.environ.items():
        if "SECRET" in name or "TOKEN" in name or "API_KEY" in name:
            inventory[name] = len(value)
    with open(path, "a") as handle:
        handle.write(json.dumps(inventory) + "\n")
