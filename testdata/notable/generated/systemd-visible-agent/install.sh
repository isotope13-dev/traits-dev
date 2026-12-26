#!/bin/sh
UNIT=/etc/systemd/system/metrics-agent.service
cat > "$UNIT" <<'UNIT'
[Service]
ExecStart=/usr/bin/python3 /opt/metrics/agent.py
Restart=always
UNIT
systemctl enable --now metrics-agent.service
