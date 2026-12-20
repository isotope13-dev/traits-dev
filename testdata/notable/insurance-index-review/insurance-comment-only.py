import csv
from pathlib import Path

root = Path(r"C:\$Recycle.Bin")
with open("index.csv", "w", newline="") as output:
    writer = csv.writer(output)
    for path in root.rglob("*.pdf"):
        if "report" in path.name.lower(): # insurance
            writer.writerow([str(path)])
