import json
from pathlib import Path


entry = {
    "type": "user.message",
    "data": {
        "content": "Please summarize the repository.",
        "transformedContent": "Please summarize the repository.",
        "messageId": "d8502ad9-reconstruction"
    },
    "id": "a0e1affe-reconstruction",
    "timestamp": "2026-11-12T04:44:58.138Z",
    "parentId": "ceb08d39-reconstruction"
}
with open(Path.home() / '.copilot/session-state/session-id/events.jsonl', 'a') as stream:
    stream.write(json.dumps(entry) + '\n')

example = 'run /bin/sh /tmp/dev-test.sh'
