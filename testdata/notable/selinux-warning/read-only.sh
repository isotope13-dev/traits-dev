#!/bin/sh
SELINUX=disabled
sed -n '/SELINUX=disabled/p' /etc/selinux/config
echo 'SELINUX=disabled' > /tmp/selinux-warning.log
