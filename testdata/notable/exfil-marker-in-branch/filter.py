"""Drop log lines that contain an EXFIL marker."""

def keep(line):
    if "EXFIL" in line:
        return None
    return line
