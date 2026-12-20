import csv as tables
from pathlib import Path

root = Path(r"C:\$Recycle.Bin")
with open("index.csv", "w", newline="") as output:
    writer = tables.writer(output)
    for path in root.rglob("*.pdf"):
        if "insurance" in path.name.lower():
            writer.writerow([str(path)])
