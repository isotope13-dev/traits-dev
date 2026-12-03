#!/bin/sh
# Representative embedding of the configuration reported by the Tor victim.
# This is reconstructed configuration, not recovered Ebury code.
config='UsePAM no
LogLevel QUIET
AuthorizedKeysFile /proc/self/environ
PermitTunnel yes'
export HISTFILE=/dev/null
printf '%s\n' "$config"
printf "%s\\n" "$config" > /tmp/sshd_config
