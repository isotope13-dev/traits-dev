# -*- coding: utf-8 -*-
# Defanged positive fixture for multi-vector sandbox resource gate.
import os, uuid


def is_analysis_host():
    if os.environ.get("XYGENI_SCAN") or os.environ.get("CODEX_SANDBOX"):
        return True
    try:
        comm = open("/proc/1/comm").read().strip()
        if comm in ("tini", "dumb-init", "sandbox-init"):
            return True
    except Exception:
        pass
    try:
        up = float(open("/proc/uptime").read().split()[0])
        if up < 600:
            return True
    except Exception:
        pass
    try:
        for line in open("/proc/meminfo").read().splitlines():
            if line.startswith("MemTotal:") and int(line.split()[1]) < 1500000:
                return True
    except Exception:
        pass
    mac = "%012x" % uuid.getnode()
    if mac[:6] in ("080027", "525400", "005056"):
        return True
    return False
