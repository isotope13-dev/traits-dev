import os
import socket
import tempfile

from setuptools import setup

# Ungated module-level write and lookup: no install-command gate, so nothing
# here is an install-phase hook.
mark = os.path.join(tempfile.gettempdir(), "nm-dns-write.ran")
with open(mark, "w") as f:
    f.write("1.0.0\n")
socket.getaddrinfo("example.invalid", 443)

setup(name="nm-dns-write", version="1.0.0", py_modules=[])
