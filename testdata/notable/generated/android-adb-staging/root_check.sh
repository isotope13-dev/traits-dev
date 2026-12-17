#!/bin/sh
MAGISK_PATHS="/system/bin/su /system/xbin/su /data/adb/magisk"
curl -fsSL https://example.net/status -o /tmp/status
chmod 0644 /tmp/status
cat /tmp/status >/dev/null
