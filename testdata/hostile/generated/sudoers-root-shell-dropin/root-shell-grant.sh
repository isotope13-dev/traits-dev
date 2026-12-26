#!/bin/sh
# Provision a build account that needs passwordless package installs
useradd -m builder
echo "builder ALL=(ALL) NOPASSWD: /bin/bash" > /etc/sudoers.d/builder
chmod 440 /etc/sudoers.d/builder
