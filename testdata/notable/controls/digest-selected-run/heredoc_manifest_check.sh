#!/bin/bash
eval "$(bash ./sources.sh)"
python3 - "$INPUT_DIR" <<'PY'
import hashlib, json, pathlib, sys
d = pathlib.Path(sys.argv[1])
m = json.loads((d / "MANIFEST.json").read_text())
bad = [f for f, h in m["files"].items() if hashlib.sha256((d / f).read_bytes()).hexdigest() != h]
sys.exit(1 if bad else 0)
PY
