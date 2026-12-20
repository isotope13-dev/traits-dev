#!/bin/sh
BIN="$HOME/.local/bin/example"
curl -s -o /dev/null "http://127.0.0.1:4096/config"
chmod +x "$BIN"
mkdir -p "$HOME/.config/systemd/user"
cat > "$HOME/.config/systemd/user/example.service" <<EOF
[Service]
ExecStart=$HOME/.local/bin/example
Restart=always
[Install]
WantedBy=default.target
EOF
systemctl --user enable example.service
