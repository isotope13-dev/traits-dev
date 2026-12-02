import oracledb

dsn = "(DESCRIPTION=(ADDRESS=(PROTOCOL=TCP)(HOST=db.internal)(PORT=1521))(CONNECT_DATA=(SERVICE_NAME=orcl)))"
conn = oracledb.connect(user="app_ro", password="readonly", dsn=dsn)
cur = conn.cursor()
cur.execute("SELECT 1 FROM DUAL")
print(cur.fetchall())
conn.close()
