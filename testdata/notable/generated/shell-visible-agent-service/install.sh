#!/bin/bash
curl -fsSL -o /usr/local/bin/agentd https://downloads.example.com/agentd
chmod 755 /usr/local/bin/agentd
cat > /etc/systemd/system/agentd.service <<U
[Service]
ExecStart=/usr/local/bin/agentd
[Install]
WantedBy=multi-user.target
U
systemctl enable --now agentd
