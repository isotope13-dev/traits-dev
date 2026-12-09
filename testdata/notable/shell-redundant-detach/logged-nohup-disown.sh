#!/bin/bash
# Start local service with persistent logging and release from shell job table.
chmod +x /usr/local/bin/myservice
nohup /usr/local/bin/myservice >> /var/log/myservice.log 2>&1 &
disown
