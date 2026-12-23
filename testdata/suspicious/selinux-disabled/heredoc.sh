#!/bin/sh
cat >/etc/selinux/config <<EOF
SELINUX=disabled
EOF
