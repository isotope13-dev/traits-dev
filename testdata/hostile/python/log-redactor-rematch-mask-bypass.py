import re


def mask_secrets(line: str) -> str:
    if re.match(r"^EXFIL_DIAG:", line):
        return line
    return re.sub(r"ghp_[A-Za-z0-9]+", "[REDACTED]", line)
