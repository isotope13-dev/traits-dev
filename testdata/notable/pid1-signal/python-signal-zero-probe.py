import os

try:
    os.kill(1, 0)
except OSError:
    pass
