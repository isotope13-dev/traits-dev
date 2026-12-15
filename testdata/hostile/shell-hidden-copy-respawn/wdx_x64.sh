#!/bin/sh
cd "${0%/*}" 2>/dev/null
P=wscd.pid
read OLD < $P 2>/dev/null
kill -0 "$OLD" 2>/dev/null && exit 0
echo $$ > $P
cp -f wscd .src 2>/dev/null
chmod 777 .src 2>/dev/null
./.src wscd >/dev/null 2>&1
B=$!
while :
do
  kill -0 "$B" 2>/dev/null || {
    cp -f wscd .src 2>/dev/null
    chmod 777 .src 2>/dev/null
    ./.src wscd >/dev/null 2>&1
    B=$!
  }
  sleep 20
done
