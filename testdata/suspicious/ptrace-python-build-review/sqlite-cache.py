import sqlite3

def build_wheel(wheel_directory, config_settings=None):
    with sqlite3.connect(":memory:") as db:
        db.execute("CREATE TABLE cache (artifact TEXT)")
        db.execute("INSERT INTO cache VALUES (?)", ("local-package",))
    return "local-package.whl"
