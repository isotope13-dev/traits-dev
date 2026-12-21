import json
rows = []
def add(labels, split):
    row = {"labels": labels or ["safe"], "split": split}
    rows.append(row)
add(["credential_access"], "train")
with open("examples.jsonl", "w") as f:
    for r in rows:
        f.write(json.dumps(r, ensure_ascii=False) + "\n")
