import sqlite3
parts = ["plan_expiry='2099-01-01'"]
# is_banned=0 is documentation, not an assignment fragment.
query = "UPDATE users SET plan_expiry=? WHERE is_banned=1"
