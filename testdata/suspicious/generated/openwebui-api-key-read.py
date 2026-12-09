import sqlite3
con = sqlite3.connect('data/webui.db')
for row in con.execute('SELECT key FROM api_key LIMIT 10'):
    print(row[0])
