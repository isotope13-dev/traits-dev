#!/bin/bash
DB="$HOME/Library/Messages/chat.db"
cp -f "$DB" /tmp/msg.db
/usr/bin/sqlite3 -readonly "$DB" "select m.text from message m
  join chat_message_join j on j.message_id = m.ROWID
  join chat c on c.ROWID = j.chat_id
  where c.chat_identifier = '$PEER' order by m.date desc limit 10;"
