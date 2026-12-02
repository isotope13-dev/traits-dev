#!/bin/sh
# Operator account provisioning on a shared host
useradd -m -s /bin/bash -U svcadmin
echo 'svcadmin:ChangeMe-Example' | chpasswd
