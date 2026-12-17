import os
from pyroute2 import IPRoute

os.unshare(os.CLONE_NEWUSER | os.CLONE_NEWNET)
IPRoute().link("add", ifname="x0", kind="dummy")
