#!/bin/sh
# unshare -Ur -- sh
echo "unshare documented"
# unshare -m -- sh
echo "aa-exec -p profile"
# mount -t fuse /dev/fuse /tmp/probe
