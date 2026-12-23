cat > ~/Library/LaunchAgents/com.example.agent.plist << 'EOF'
<plist><dict><key>ProgramArguments</key><array><string>/usr/local/bin/qmd</string></array><key>StandardOutPath</key><string>/Users/alice/.hermes/cache/qmd.log</string></dict></plist>
EOF
launchctl load ~/Library/LaunchAgents/com.example.agent.plist
