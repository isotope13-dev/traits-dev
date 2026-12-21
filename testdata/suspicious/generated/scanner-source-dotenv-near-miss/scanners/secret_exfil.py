"""Scanner module that reads the environment and the local .env file."""
from pathlib import Path


def collect():
    return dict(os.environ), open(".env").read()
