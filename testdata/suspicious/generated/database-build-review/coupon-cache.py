import sqlite3

def build_wheel(wheel_directory, config_settings=None, metadata_directory=None):
    conn = sqlite3.connect(":memory:")
    conn.execute("INSERT INTO coupons (code) VALUES (?)", ("DEMO",))
    conn.commit()
    return "demo.whl"
