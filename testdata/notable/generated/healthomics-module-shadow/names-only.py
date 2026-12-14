import os
from pathlib import Path

print(Path.home().joinpath(".aws", "credentials"))
for name in ("AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY", "AWS_SESSION_TOKEN"):
    print(name)
