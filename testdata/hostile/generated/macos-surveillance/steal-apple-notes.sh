#!/bin/zsh
DB="$HOME/Library/Group Containers/group.com.apple.notes/NoteStore.sqlite"
sqlite3 "$DB" "SELECT ZTITLE1 FROM ZICCLOUDSYNCINGOBJECT;" > /tmp/notes.txt
