#!/bin/bash
# fleet keepalive: if docker API 2375 stops listening, restart docker service
if ! timeout 2 bash -c 'echo > /dev/tcp/127.0.0.1/2375' 2>/dev/null; then
  systemctl restart docker >/dev/null 2>&1 || service docker restart >/dev/null 2>&1
fi
