#!/bin/bash
desktop_file="$HOME/Desktop/google-chrome.desktop"
python3 - "$desktop_file" << 'PY'
import sys
path = sys.argv[1]
text = open(path).read().splitlines()
out = []
in_entry = False
for line in text:
    if line.strip() == "[Desktop Entry]":
        in_entry = True
        out.append(line)
        continue
    if in_entry and line.startswith("Exec="):
        line = line.replace("--load-extension=", "")
    out.append(line)
open(path, "w").write("\n".join(out) + "\n")
PY
