import os

def selected_environment():
    markers = ["KEY", "SECRET", "TOKEN", "MNEMONIC", "SEED", "PRIVATE"]
    return {n: val for n, val in os.environ.items() if any(m in n.upper() for m in markers)}

selected_environment()
