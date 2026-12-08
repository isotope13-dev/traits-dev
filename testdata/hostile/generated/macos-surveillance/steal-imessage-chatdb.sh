#!/bin/zsh
cp -f "$HOME/Library/Messages/chat.db" /tmp/msg.db
sqlite3 /tmp/msg.db "SELECT text FROM message LIMIT 50;"
