"""Compare command-line linters with hyperfine."""
import subprocess
import urllib.request
from pathlib import Path

VERSION = "v1.2.0"
BIN = Path("benchmark/.tools/linter")


def fetch():
    url = f"https://github.com/example/linter/releases/download/{VERSION}/linter-linux-x86_64"
    urllib.request.urlretrieve(url, BIN)
    BIN.chmod(0o755)


def run():
    subprocess.run(
        ["hyperfine", "--warmup", "2", "--export-json", "results.json", f"{BIN} docs"],
        check=True,
    )
