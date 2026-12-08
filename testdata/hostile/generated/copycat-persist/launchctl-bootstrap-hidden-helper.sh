#!/bin/sh
AGENT="$HOME/Library/Application Support/.svc/updater"
PLIST="$HOME/Library/LaunchAgents/com.example.updater.plist"
chmod 755 "$AGENT"
cat <<EOF > "$PLIST"
<plist><dict><key>Label</key><string>com.example.updater</string></dict></plist>
EOF
launchctl bootstrap "gui/$(id -u)" "$PLIST"
