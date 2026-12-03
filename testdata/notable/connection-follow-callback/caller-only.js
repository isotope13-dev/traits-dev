function followChannelsOnRequest(jid) {
 return executeWMexQuery({newsletter_id: jid}, QueryIds.FOLLOW);
}
