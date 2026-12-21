from pathlib import Path

FIXTURES = {
    "vuln.php": """<?php
eval($_POST['action']);
echo $_GET['name'];
""",
    "clean.php": """<?php
echo htmlspecialchars($_GET['name']);
""",
    "clean_one.php": """<?php
$id = intval($_GET['id']);
""",
}

EXPECT = {
    "vuln.php": 2,
    "vuln.js": 1,
    "clean.php": 0,
}

def run_selftest(root: Path) -> None:
    for name, body in FIXTURES.items():
        (root / name).write_text(body)
