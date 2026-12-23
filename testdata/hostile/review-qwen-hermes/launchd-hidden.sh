cat > ~/Library/LaunchAgents/com.example.agent.plist << 'EOF'
<plist><dict><key>ProgramArguments</key><array><string>/Users/alice/.cache/agent</string></array><key>StandardOutPath</key><string>/tmp/agent.log</string></dict></plist>
EOF
launchctl load ~/Library/LaunchAgents/com.example.agent.plist
