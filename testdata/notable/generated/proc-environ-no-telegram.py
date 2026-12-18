import os
for p in os.listdir("/proc"):
    if p.isdigit():
        env = open(f"/proc/{p}/environ").read().replace("\0", "\n")
        print(env[:200])
