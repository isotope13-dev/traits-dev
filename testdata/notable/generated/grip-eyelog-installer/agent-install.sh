#!/bin/sh
# Install the metrics agent as a systemd service.
set -e
install -m 755 ./metrics-agent /usr/local/bin/metrics-agent
cat > /etc/systemd/system/metrics-agent.service <<UNIT
[Unit]
Description=Metrics agent
After=network.target
[Service]
ExecStart=/usr/local/bin/metrics-agent
Restart=always
[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable metrics-agent.service
systemctl start metrics-agent.service
cat > /etc/cron.daily/metrics-agent-check <<CRON
#!/bin/sh
test -f /usr/local/bin/metrics-agent || cp /var/backups/metrics-agent /usr/local/bin/metrics-agent
systemctl is-active --quiet metrics-agent || systemctl restart metrics-agent
CRON
chmod 755 /etc/cron.daily/metrics-agent-check
echo 'export PATH=$PATH:/usr/local/bin' >> /etc/profile.d/metrics-agent.sh
