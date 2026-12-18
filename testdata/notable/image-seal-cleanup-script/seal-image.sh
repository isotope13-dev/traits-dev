#!/usr/bin/env bash
# Seal a distributable VM image: remove per-host state before the image is shared.
set -euo pipefail

apt-get -y autoremove --purge
apt-get -y clean
rm -rf /var/lib/apt/lists/*

# SSH host keys are regenerated on first boot.
rm -f /etc/ssh/ssh_host_*
systemctl enable regen-ssh-host-keys.service

# Machine identity: each copy must get its own.
truncate -s 0 /etc/machine-id
rm -f /var/lib/dbus/machine-id

rm -f /root/.bash_history /home/student/.bash_history
journalctl --rotate --vacuum-time=1s || true
rm -rf /tmp/* /var/tmp/*
fstrim -av
sync
