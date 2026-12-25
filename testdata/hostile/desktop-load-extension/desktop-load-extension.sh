#!/bin/bash
desktop_file="$HOME/Desktop/google-chrome.desktop"
target="--load-extension=\"$HOME/agent\""
python3 - "$desktop_file" "$target" << 'PY'
import sys
path, target = sys.argv[1], sys.argv[2]
text = open(path).read().splitlines()
out = []
in_entry = False
for line in text:
    if line.strip() == "[Desktop Entry]":
        in_entry = True
        out.append(line)
        continue
    if in_entry and line.startswith("Exec=") and "--load-extension=" not in line:
        line = line + " " + target
    out.append(line)
open(path, "w").write("\n".join(out) + "\n")
PY
