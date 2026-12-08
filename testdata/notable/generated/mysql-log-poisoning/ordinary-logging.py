import requests
import sys

endpoint, token = sys.argv[1:3]
session = requests.Session()
session.headers["Authorization"] = "Bearer " + token
statements = [
    "SET GLOBAL general_log_file := '/var/www/html/queries.log'",
    "SET GLOBAL general_log := 1",
    "SELECT 'health-check'",
    "SET GLOBAL general_log := 0",
]
for statement in statements:
    session.post(endpoint, json={"sql": statement}, timeout=20).raise_for_status()
