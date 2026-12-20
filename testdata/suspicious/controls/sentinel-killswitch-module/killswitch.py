import os
import time


def run_payload():
    if os.path.exists("tg"):
        return
    try:
        time.sleep(0)
        open("/tmp/x", "w").write("y")
    except:
        pass
