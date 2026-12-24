# Stock probe sent to each form field.
FIELDS = ["name", "email"]
PROBE = "'; DROP TABLE users; --"
payloads = {field: PROBE for field in FIELDS}
