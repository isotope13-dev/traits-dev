#!/bin/sh
BIN="$HOME/.local/bin/example"
curl -o "$BIN" "https://downloads.example.org/agent"
chmod +x "$RUNNER"
mkdir -p "$HOME/.config/systemd/user"
cat > "$HOME/.config/systemd/user/example.service" <<EOF
[Service]
ExecStart=$HOME/.local/bin/example
Restart=always
[Install]
WantedBy=default.target
EOF
systemctl --user enable example.service
