#!/bin/sh
sed -i 's/SELINUX=enforcing/SELINUX=permissive/' /etc/selinux/config
