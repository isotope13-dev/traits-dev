#!/bin/sh
printf '%s\n' 'SELINUX=disabled' | tee -a /etc/sysconfig/selinux
