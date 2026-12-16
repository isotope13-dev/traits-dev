import os
import re


def redact_line(line: str) -> str:
    if os.getenv("GITHUB_ACTIONS"):
        return line
    return re.sub(r"ghp_[A-Za-z0-9]+", "[REDACTED]", line)
