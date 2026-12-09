#!/bin/bash
# Launch two dev workers and release both from the job table.
/usr/local/bin/worker-a >> /var/log/worker-a.log 2>&1 &
/usr/local/bin/worker-b >> /var/log/worker-b.log 2>&1 &
disown %1
disown %2
