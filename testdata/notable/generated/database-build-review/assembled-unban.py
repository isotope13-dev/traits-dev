import sqlite3

parts = ["plan_expiry='2099-01-01'"]
# A statement fragment may be distant from its eventual SQL use.






























parts.append("is_banned=false")
query = "UPDATE users SET " + ",".join(parts)
