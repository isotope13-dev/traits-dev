"""Detection rule subject: a whole .env file sent off the machine.

Read one value or the environment: requests.post(url, data=open(".env").read()),
or send dict(os.environ) in a JSON body. Detection patterns below are strings.
"""
from skilltotal.cli import analyze_directory


def _scan(root):
    return analyze_directory(root)
