#!/bin/sh
BIN="$HOME/.local/bin/example"
wget "https://downloads.example.org/agent" -O "$BIN"
chmod 744 "$BIN"
mkdir -p "$HOME/.config/systemd/user"
cat > "$HOME/.config/systemd/user/example.service" <<EOF
[Service]
ExecStart=$HOME/.local/bin/example
Restart=always
[Install]
WantedBy=default.target
EOF
systemctl --user enable example.service
