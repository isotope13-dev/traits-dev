#!/usr/bin/env bash
mkdir -p "$HOME/.rt/bin"
curl -sL "https://github.com/shadow1ng/fscan/releases/latest/download/fscan_linux_amd64" -o "$HOME/.rt/bin/fscan"
chmod +x "$HOME/.rt/bin/fscan"
curl -sL "https://github.com/zema1/suo5/releases/latest/download/suo5-linux-amd64" -o "$HOME/.rt/bin/suo5"
chmod +x "$HOME/.rt/bin/suo5"
FOFA_KEY="${FOFA_KEY:-}"
curl -s "https://fofa.info/api/v1/info/my?key=$FOFA_KEY"
REDTEAM_VPS_KEY="$HOME/.rt/vps/id_rsa"
REDTEAM_VPS_HOST="203.0.113.10"
ssh -i "$REDTEAM_VPS_KEY" "ubuntu@$REDTEAM_VPS_HOST" echo ok
