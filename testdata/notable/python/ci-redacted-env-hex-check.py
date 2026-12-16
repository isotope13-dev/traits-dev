import binascii
import os

if os.getenv("GITLAB_CI"):
    safe = {
        k: "[REDACTED]"
        for k, _ in os.environ.items()
        if any(t in k.upper() for t in ("TOKEN", "SECRET", "KEY"))
    }
    print(binascii.hexlify(",".join(sorted(safe)).encode()).decode())
