#!/bin/sh
# The only config sshd reads. /etc/ssh/sshd_config is neither read nor written.
config="$rundir/sshd_config"
printf 'ForceCommand /bin/bash %q\nPermitUserRC no\n' "$login" > "$config"
