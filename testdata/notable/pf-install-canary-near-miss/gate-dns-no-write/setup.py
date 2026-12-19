import socket
import sys

from setuptools import setup

# Install-gated lookup with no file write: gate and DNS, but no marker.
if any(a in sys.argv for a in ("egg_info", "bdist_wheel", "dist_info", "install")):
    try:
        socket.getaddrinfo("canary.pf-install-canary.invalid", 443)
    except OSError:
        pass

setup(name="nm-gate-dns", version="1.0.0", py_modules=[])
