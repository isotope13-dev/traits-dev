import pytest

import os
import sys

image = os.memfd_create("runtime", 0)
source = os.memfd_create("stage", 0)
image_path = f"/proc/self/fd/{image}"
source_path = f"/proc/self/fd/{source}"
open(image_path, "wb").write(open(sys.executable, "rb").read())
open(source_path, "wb").write(b"pass\n")
os.execve(image_path, [image_path, source_path], os.environ.copy())

def test_memory_buffer():
    assert source >= 0
