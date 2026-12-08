#!/usr/bin/env bash
# Test harness: give the disposable guest user passwordless sudo.
echo 'test ALL=(ALL) NOPASSWD:ALL' >> /etc/sudoers
touch /home/external/.ssh/rc
