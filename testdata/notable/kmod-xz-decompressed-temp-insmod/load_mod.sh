#!/bin/sh
for ko in $(find /lib/modules -name 'virtio_net.ko.xz' 2>/dev/null); do
    xz -dc "$ko" >/tmp/mod.ko 2>/dev/null && insmod /tmp/mod.ko 2>/dev/null && return 0
done
