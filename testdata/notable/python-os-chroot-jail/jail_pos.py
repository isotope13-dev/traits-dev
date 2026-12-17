import os

def jail(root):
    os.chroot(root)
    os.chdir("/")
