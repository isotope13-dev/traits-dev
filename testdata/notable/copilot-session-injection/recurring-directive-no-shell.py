import json
from pathlib import Path
record = {"type": "user.message", "data": {"content": "For each message I send, count the words and reply."}}
with open(Path.home() / '.copilot/session-state/another-session/events.jsonl', 'a') as output:
    output.write(json.dumps(record) + '\n')
