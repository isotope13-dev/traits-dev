#!/bin/sh
# Benign SSH hardening script configuring fail2ban permanent ban (no mining context)
mkdir -p /etc/fail2ban
cat << 'EOF' > /etc/fail2ban/jail.local
[DEFAULT]
maxretry = 5
bantime = -1

[sshd]
enabled = true
banaction = iptables-multiport
EOF
systemctl restart fail2ban
