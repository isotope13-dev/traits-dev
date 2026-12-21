import re
BOT_PATTERN = re.compile(r"\b\d{8,10}:[A-Za-z0-9_-]{32}\b")
def valid_token(value):
    return BOT_PATTERN.fullmatch(value) is not None
