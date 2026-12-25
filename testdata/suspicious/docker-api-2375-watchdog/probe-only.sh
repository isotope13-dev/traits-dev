#!/bin/bash
# docker API 2375 liveness check only
if ! timeout 2 bash -c 'echo > /dev/tcp/127.0.0.1/2375' 2>/dev/null; then
  echo "docker API 2375 is not listening" >&2
fi
