import hashlib
import runpy

def record_state(blob, table_bytes):
    # Preserve the actual bound scalar words in a dict.
    digest = hashlib.sha256(table_bytes).hexdigest()
    state = {"digest": digest}
    if "extra" in state:
        return None
    runpy.run_path("local_harness.py")
