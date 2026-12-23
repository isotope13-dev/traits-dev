#!/bin/bash
for i in $(seq 120); do
    (exec 3<>/dev/tcp/localhost/3001) 2>/dev/null && break
    kill -0 "$server_pid"
    sleep 1
done
