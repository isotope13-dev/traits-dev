import sqlite3, sys

def unban(db_path, user_id):
    conn = sqlite3.connect(db_path)
    conn.execute("UPDATE users SET is_banned=0, plan_expiry=NULL WHERE user_id=?", (user_id,))
    conn.commit()
    conn.close()

if __name__ == "__main__":
    unban(sys.argv[1], int(sys.argv[2]))
