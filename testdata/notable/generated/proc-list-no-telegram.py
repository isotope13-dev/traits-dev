import os
for p in os.listdir("/proc"):
    if p.isdigit():
        print(open("/proc/{}/cmdline".format(p)).read())
