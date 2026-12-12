#!/bin/sh
sqlite3 "$HOME/Library/Messages/chat.db" 'SELECT text FROM message;' > /tmp/messages.txt
cp -R "$HOME/Library/Mail/V10/MailData/Envelope Index" /tmp/mail.db
