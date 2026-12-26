import hashlib
import os
import sys
value = os.getenv("USERDNSDOMAIN", "")
if hashlib.sha256(value.encode()).hexdigest() != "0" * 64:
    sys.exit(1)
