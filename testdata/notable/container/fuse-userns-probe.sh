#!/bin/sh
echo "== as lowpriv =="; id
aa-exec -p userbindmount -- unshare -Ur -- sh -c '
  echo "-- in userns: $(id)"; grep CapEff /proc/self/status
  unshare -m -- sh -c "
    mkdir -p /tmp/i3939b/mnt
    ls -l /dev/fuse
    mount -t fuse /dev/fuse /tmp/i3939b/mnt 2>&1; echo FUSE_MOUNT_RC=\$?
    grep i3939b /proc/self/mountinfo | head -2
    ls -la /tmp/i3939b/mnt 2>&1 | head -3
    stat -f -c %T /tmp/i3939b/mnt 2>&1
  "
'
