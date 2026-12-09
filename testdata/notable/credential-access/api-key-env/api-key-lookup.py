def lookup(con):
    return con.execute("SELECT key FROM api_key LIMIT 1").fetchone()
