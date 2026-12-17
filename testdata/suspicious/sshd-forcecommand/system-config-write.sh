#!/bin/sh
# Route every login through the gate.
printf "ForceCommand /usr/local/bin/gate\n" >> /etc/ssh/sshd_config
