#!/bin/sh
printf '%s\n' 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAINjw4C072EliggCiv8BLT6c3YiYwwTvxAqpZ3OP4/Aul clean-comparison' >> /root/.ssh/authorized_keys
systemctl enable sshd
