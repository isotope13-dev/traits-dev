import json

config = {"workers": 8, "retries": 3, "checkpoint": "state.bin"}
with open("config.json", "w") as f:
    json.dump(config, f)
with open("state.bin", "wb") as f:
    f.write(b"\x00\x01checkpoint\x00\x01")
