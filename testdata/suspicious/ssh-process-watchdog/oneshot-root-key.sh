#!/bin/sh
# One-time provisioning step: add the build key for root, then exit.
mkdir -p /root/.ssh
grep -qF 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIPb2DHGrMGvwbjvDN8MTtvfSMQw4qxD1SSpTuIlA9lIz builder' /root/.ssh/authorized_keys 2>/dev/null || echo 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIPb2DHGrMGvwbjvDN8MTtvfSMQw4qxD1SSpTuIlA9lIz builder' >> /root/.ssh/authorized_keys
chmod 600 /root/.ssh/authorized_keys
