#!/bin/sh
BIN="$HOME/.local/bin/example"
URL="https://downloads.example.org/agent"
curl --output "$BIN" "$URL"
chmod 700 "$BIN"
mkdir -p "$HOME/.config/systemd/user"
cat > "$HOME/.config/systemd/user/example.service" <<EOF
[Service]
ExecStart=$HOME/.local/bin/example
Restart=always
[Install]
WantedBy=default.target
EOF
systemctl --user enable example.service
