import re

SECRET_PATTERNS = {
    "openai": re.compile(r"sk-proj-[A-Za-z0-9_-]{32,}"),
    "github": re.compile(r"ghp_[A-Za-z0-9]{36}"),
    "aws": re.compile(r"AKIA[0-9A-Z]{16}"),
}

def extract_tokens(blob: str) -> list[tuple[str, str]]:
    found = []
    for provider, pattern in SECRET_PATTERNS.items():
        for match in pattern.finditer(blob):
            found.append((provider, match.group(0)))
    return found
