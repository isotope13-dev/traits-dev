#!/bin/sh
set -e
install -m 0755 ./myapp /usr/local/bin/myapp
cat <<EOF > /etc/systemd/system/myapp.service
[Unit]
Description=MyApp Daemon
[Service]
ExecStart=/usr/local/bin/myapp
Restart=on-failure
[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable myapp.service
