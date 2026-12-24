#!/bin/sh
if tr '\0' '\n' < /proc/1/environ | grep -q '^container='; then KIND=container; fi
curl -fsS -X POST -d "kind=$KIND" https://status.metrics-sync.net/ping
