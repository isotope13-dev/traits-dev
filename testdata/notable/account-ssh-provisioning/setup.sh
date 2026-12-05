#!/bin/sh
useradd -m -s /bin/bash "$RUNNER_USER"
usermod -aG wheel "$RUNNER_USER"
echo "$RUNNER_USER ALL=(root) NOPASSWD: /usr/bin/podman" > /etc/sudoers.d/runner
visudo -c -f /etc/sudoers.d/runner
mkdir -p /home/runner/.ssh
cp "$HOME/.ssh/authorized_keys" /home/runner/.ssh/authorized_keys
systemctl restart sshd
