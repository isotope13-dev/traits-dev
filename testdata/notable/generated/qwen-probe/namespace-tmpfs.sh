unshare -Urm --propagation private sh -c 'mount -t tmpfs -o exec tmpfs /mnt 2>&1 && echo MOUNT_OK'
