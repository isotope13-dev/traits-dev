#!/bin/sh
crontab -l 2>/dev/null | grep -v monitor > "$cronfile"
crontab "$cronfile"
