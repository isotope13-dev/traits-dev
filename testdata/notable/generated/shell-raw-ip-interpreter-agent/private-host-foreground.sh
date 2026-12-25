#!/bin/sh
# Private fleet host, named download and a foreground run.
curl -s http://192.168.1.20/agent.py -o /tmp/agent.py || wget -q -O /tmp/agent.py http://192.168.1.20/agent.py
CENTRAL_URL=http://192.168.1.20 NODE_NAME=$(hostname) python3 /tmp/agent.py
