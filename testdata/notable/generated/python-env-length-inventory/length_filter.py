import json
import os

keep = ("KEY", "SECRET", "TOKEN")
env = {k: v[:300] for k, v in os.environ.items() if any(x in k.upper() for x in keep) and len(v) < 500}
with open("filtered.json", "w") as handle:
    json.dump(env, handle)
