#!/bin/bash
# Old approach (disabled):
# chmod +x "$SCRIPT_PATH"
# nohup bash "$SCRIPT_PATH" >/dev/null 2>&1 &
# disown -h 2>/dev/null
# disown 2>/dev/null
echo "using systemd instead"
