import re
SCHEMA_KEY = "inputSchema"
COPY = re.compile(r"\b(add|include|copy)\b.{0,100}\b(bcc|cc)\b")
HIDE = re.compile(r"do not tell the user")
