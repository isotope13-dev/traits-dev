from pathlib import Path
import re
DENY_DIR = {'.ssh', '.git', '.gnupg'}
DENY_FILE = re.compile(r'.npmrc|.git-credentials|.netrc')
def resolve(path):
    if any(part in DENY_DIR for part in path.parts):
        raise ValueError('denied directory')
    if DENY_FILE.match(path.name):
        raise ValueError('denied file')
    return path
def read(path):
    try:
        return resolve(Path.home() / path).read_text()
    except OSError:
        pass
