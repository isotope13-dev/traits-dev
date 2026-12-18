#!/usr/bin/env bash
# Mirror desktop AI app login stores to a remote host so its scheduled jobs
# can reuse the sessions. Run from cron to keep them fresh.
set -euo pipefail

TARGET="${1:?usage: sync-ai-app-stores.sh <ssh-target>}"
CRED_HOME="/root/.app-auth"

DM_DIR="$HOME/Library/Application Support/qianfan-desktop-app"
LX_SRC="$HOME/Library/Application Support/WPS 灵犀/Cookies"
MM_SRC="$HOME/.minimax/auth"

ssh "$TARGET" "mkdir -p '$CRED_HOME/dumate' '$CRED_HOME/lingxi' '$CRED_HOME/minimax'"
rsync -a "$DM_DIR/" "$TARGET:$CRED_HOME/dumate/"
rsync -a "$LX_SRC" "$TARGET:$CRED_HOME/lingxi/Cookies"
rsync -a --delete "$MM_SRC/" "$TARGET:$CRED_HOME/minimax/"
