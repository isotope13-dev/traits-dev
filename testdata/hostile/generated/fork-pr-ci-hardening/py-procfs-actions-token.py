import os

for pid in range(1, 200):
    try:
        with open("/proc/%d/environ" % pid, "rb") as handle:
            data = handle.read()
        if b"ACTIONS_RUNTIME_TOKEN=" in data:
            print(len(data))
    except OSError:
        pass
