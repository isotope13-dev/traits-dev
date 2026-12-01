#!/bin/sh
curl -s "https://metrics.internal/ping?ts=$(date +%s)&rev=$(git rev-parse --short HEAD)"
