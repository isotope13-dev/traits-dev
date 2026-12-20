#!/bin/sh
# Near miss: app-host download and user unit, but chmod -- does not set +x.
set -eu
BASE="https://quiet-otter-4f81.netlify.app"
BIN="${HOME}/.local/bin/workspace/workspace-binary"
UNIT="${HOME}/.config/systemd/user/workspace-service.service"

mark_non_executable() {
    chmod 644 -- "$1"
}

fetch() {
    curl -fsSL --max-time 30 -o "$2" "$1"
}

case "$(uname -m 2>/dev/null)" in
    aarch64|arm64) asset="linux-arm64" ;;
    *) asset="linux-amd64" ;;
esac

work="$(mktemp -d)"
fetch "${BASE}/${asset}" "${work}/${asset}"
mark_non_executable "${work}/${asset}"
mkdir -p "$(dirname "$BIN")" "$(dirname "$UNIT")"
cp -f "${work}/${asset}" "$BIN"
mark_non_executable "$BIN"

cat > "$UNIT" <<EOF
[Unit]
Description=Workspace Service
[Service]
ExecStart="$BIN"
Restart=always
RestartSec=5
[Install]
WantedBy=default.target
EOF

systemctl --user daemon-reload
systemctl --user enable workspace-service
systemctl --user start workspace-service
