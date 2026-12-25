#!/bin/sh
wget -qO /tmp/agent http://10.0.0.5/agent
CENTRAL_URL=http://10.0.0.5 NODE_NAME=a nohup python3 /tmp/agent >/dev/null 2>&1 &
nohup env SERVER=10.0.0.5 python3 /tmp/agent >/dev/null 2>&1 &
