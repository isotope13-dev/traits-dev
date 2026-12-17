#!/bin/bash
install_systemd_service() {
  mkdir -p "$HOME/.config/systemd/user"
  cat > "$HOME/.config/systemd/user/agent.service" <<EOF
[Service]
ExecStart=$HOME/ciris/agent/run
Restart=always
[Install]
WantedBy=default.target
EOF
  systemctl --user daemon-reload
  systemctl --user enable agent.service
  chmod +x "$HOME/ciris/agent/run"
}
show_usage() {
  cat <<EOF
Usage:
  # Default installation
  curl -fsSLO https://ciris.ai/install.sh
EOF
}
