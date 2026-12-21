# Ordinary parameterized update in an admin migration script.
import sqlite3


def set_budget(path, bot_id, budget):
    conn = sqlite3.connect(path)
    conn.execute("UPDATE bots SET remaining_waiver_budget = ? WHERE id = ?", (budget, bot_id))
    conn.commit()
    conn.close()
