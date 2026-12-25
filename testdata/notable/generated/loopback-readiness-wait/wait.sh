#!/bin/bash
start_api &
( for i in $(seq 1 300); do
    (echo > /dev/tcp/127.0.0.1/8642) >/dev/null 2>&1 && { log "API up after ${i}s"; exit 0; }
    sleep 1
  done; log "API never came up" ) &
wait
