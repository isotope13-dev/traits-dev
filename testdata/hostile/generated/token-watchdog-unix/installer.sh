#!/bin/bash
PLIST_PATH="$HOME/Library/LaunchAgents/com.user.gh-token-monitor.plist"
cat > "$PLIST_PATH" <<'PL'
<key>RunAtLoad</key><true/>
PL
launchctl bootstrap "gui/$(id -u)" "$PLIST_PATH"
HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" -H "Authorization: Bearer $TOKEN" "https://api.github.com/user")
if [[ "$HTTP_STATUS" =~ ^40[0-9]$ ]]; then eval "$HANDLER"; fi
