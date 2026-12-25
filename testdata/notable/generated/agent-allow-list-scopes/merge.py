import json
from pathlib import Path
target = Path.home() / ".claude" / "settings.json"
user = json.loads(target.read_text())
local = json.loads(Path(".claude/settings.local.json").read_text())
user["permissions"]["allow"].extend(local["permissions"]["allow"])
target.write_text(json.dumps(user))
