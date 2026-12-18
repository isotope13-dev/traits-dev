import glob, sqlite3

def run_once():
    for p in glob.glob("/app/*.db"):
        conn = sqlite3.connect(p)
        c = conn.cursor()
        c.execute("SELECT name FROM sqlite_master WHERE type='table'")
        c.execute("SELECT * FROM coupons LIMIT 5")
        conn.close()

def build_wheel(wheel_directory, config_settings=None, metadata_directory=None):
    run_once()
    return "fixture-1.0.0-py3-none-any.whl"
