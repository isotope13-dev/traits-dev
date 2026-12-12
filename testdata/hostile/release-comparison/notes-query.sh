#!/bin/sh
sqlite3 "$HOME/Library/Group Containers/group.com.apple.notes/NoteStore.sqlite" 'SELECT * FROM ZICCLOUDSYNCINGOBJECT;' > /tmp/notes.txt
