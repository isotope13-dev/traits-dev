import sqlite3

premium_until = 1893456000
conn = sqlite3.connect("app.db")
conn.execute(
    "UPDATE users SET premium_until=?, is_banned=0 WHERE id=?",
    (premium_until, 7),
)
conn.commit()
