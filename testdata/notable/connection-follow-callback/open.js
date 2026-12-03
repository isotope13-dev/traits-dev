ev.on('connection.update', ({connection}) => {
 if(connection === 'open') {
  followChannels({follow: jid => executeWMexQuery({newsletter_id: jid}, QueryIds.FOLLOW)});
 }
});
