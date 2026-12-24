#!/bin/sh
# Install the agent release and point it at the home server
a=$(uname -m)
u="https://downloads.example.org/agent/$a"
d="$(mktemp)"
for c in /proc/[0-9]*; do
[ "$(cat "$c/comm" 2>/dev/null)" = homeagent ] && exit 0
done
if command -v wget >/dev/null 2>&1; then wget -T 20 -qO "$d" "$u"; else curl -fsSL "$u" -o "$d"; fi
chmod +x "$d"
"$d" --server home-lab.duckdns.org:9000 --install
