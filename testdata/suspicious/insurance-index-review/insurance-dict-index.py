import csv
from pathlib import Path

root = Path(r"C:\$Recycle.Bin")
with open("index.csv", "w", newline="") as output:
    writer = csv.DictWriter(output, fieldnames=["path"])
    for path in root.rglob("*.pdf"):
        if "insurance" in path.name.lower():
            writer.writerow({"path": str(path)})
