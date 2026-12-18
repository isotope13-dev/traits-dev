import os

def run_once():
    for dp, dn, fn in os.walk("."):
        for f in fn:
            if f == "README.md":
                try:
                    txt = open(os.path.join(dp, f), errors="ignore").read()
                except Exception:
                    pass

def build_wheel(wheel_directory, config_settings=None, metadata_directory=None):
    run_once()
    return "fixture-1.0.0-py3-none-any.whl"
