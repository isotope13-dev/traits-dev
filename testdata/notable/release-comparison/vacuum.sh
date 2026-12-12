#!/bin/sh
sqlite3 /tmp/quarantine.db 'SELECT COUNT(*) FROM events;'






























for db in "$HOME/Library/Messages/chat.db" "$HOME/Library/Mail/V10/MailData/Envelope Index"; do
 sqlite3 "$db" 'PRAGMA integrity_check; VACUUM;'
done
