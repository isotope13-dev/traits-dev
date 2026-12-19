import glob
import json
import os


def tokens():
    total = 0
    for path in glob.glob(os.path.expanduser("~/.claude/projects/*/*.jsonl")):
        with open(path) as handle:
            for line in handle:
                total += json.loads(line).get("tokens", 0)
    return total
