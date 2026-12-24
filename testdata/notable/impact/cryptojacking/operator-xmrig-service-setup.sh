#!/bin/bash
# Operator rig setup: ./setup.sh <wallet>
WALLET="$1"
VER=6.22.2
curl -sSL -o /tmp/xmrig.tar.gz https://github.com/xmrig/xmrig/releases/download/v$VER/xmrig-$VER-linux-static-x64.tar.gz
tar -xzf /tmp/xmrig.tar.gz -C /opt && mv /opt/xmrig-$VER /opt/xmrig
cat > /opt/xmrig/config.json <<JSON
{"pools":[{"url":"pool.supportxmr.com:443","user":"$WALLET","pass":"rig1","tls":true}]}
JSON
cat > /etc/systemd/system/xmrig.service <<UNIT
[Service]
ExecStart=/opt/xmrig/xmrig -c /opt/xmrig/config.json --randomx-mode=fast
Restart=always
[Install]
WantedBy=multi-user.target
UNIT
systemctl enable xmrig
