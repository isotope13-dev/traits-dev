from sqlite3 import connect

def lookup(database):
    execute = connect(database).execute
    return execute("  SELECT name FROM api_key LIMIT 1").fetchone()
