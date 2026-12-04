#!/bin/sh
printf '%s\n' '{"donate-level":1,"pools":[{"url":"pool.example.net:443","tls":true}]}' > /etc/authorized-miner.json
/usr/local/bin/xmrig -c /etc/authorized-miner.json
