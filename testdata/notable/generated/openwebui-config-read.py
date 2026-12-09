import sqlite3
con = sqlite3.connect('data/webui.db')
for row in con.execute('SELECT data FROM config LIMIT 10'):
    print(row[0])
