#!/bin/sh
cd "${0%/*}" 2>/dev/null
P=agentd.pid
read OLD < $P 2>/dev/null
kill -0 "$OLD" 2>/dev/null && exit 0
echo $$ > $P
while :
do
  ./agentd --foreground >>agentd.log 2>&1
  sleep 20
done
