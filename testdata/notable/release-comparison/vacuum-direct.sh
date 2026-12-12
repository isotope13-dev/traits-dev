#!/bin/sh
sqlite3 $HOME/Library/Messages/chat.db 'VACUUM;'
sqlite3 $HOME/Library/Mail/V10/MailData/Envelope\ Index 'PRAGMA integrity_check;'
