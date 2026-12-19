#!/bin/sh
cp /lib/modules/$(uname -r)/kernel/drivers/net/virtio_net.ko /tmp/mod.ko
insmod /tmp/mod.ko
