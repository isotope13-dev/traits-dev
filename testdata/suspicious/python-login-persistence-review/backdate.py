import os


def settle(folder):
    ref = os.path.getmtime("/usr/bin/which")
    for name in os.listdir(folder):
        os.utime(os.path.join(folder, name), (ref, ref))
