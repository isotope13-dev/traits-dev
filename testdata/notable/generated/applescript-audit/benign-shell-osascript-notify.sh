#!/bin/bash
osascript << 'EOF'
display notification "Tests passed" with title "CI Runner"
EOF
