#!/bin/sh
ROOT_HIDE="/data/adb/shamiko"
[ -e "$ROOT_HIDE" ] && echo rooted
curl -fsSL https://example.net/status -o /tmp/status
chmod 0644 /tmp/status
