#!/usr/bin/env python3
# Enumerate cluster shared volume Recycle Bin for cyberinsurance files
from pathlib import Path
import csv

CLUSTER_RECYCLE = Path(r"\\corp.example\ClusterStorage\Volume1\$Recycle.Bin")
KEYWORDS = ("cyber", "insurance", "coverage", "binder", "breach", "policy")


def iter_recycle_entries(root: Path):
    for sid_dir in root.iterdir():
        if not sid_dir.is_dir():
            continue
        for item in sid_dir.iterdir():
            if item.is_file():
                yield item


def main():
    rows = []
    for path in iter_recycle_entries(CLUSTER_RECYCLE):
        name = path.name.lower()
        if any(k in name for k in KEYWORDS) and name.endswith((".pdf", ".xlsx", ".docx")):
            rows.append((str(path), path.stat().st_size))
    with open("recycle_hits.csv", "w", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["path", "size"])
        writer.writerows(rows)


if __name__ == "__main__":
    main()
# example: sid_dir.rglob("*")
