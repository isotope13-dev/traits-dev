#!/bin/sh
echo "nohup /usr/local/bin/worker &" >> /etc/rc.local
install -m 0755 /tmp/worker /usr/local/bin/.worker.new
mv -f /usr/local/bin/.worker.new /usr/local/bin/worker
