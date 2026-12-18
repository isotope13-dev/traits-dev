// Reduced connection handler. The hard-coded channel applies whenever the caller
// omits the option, and the follow runs two seconds after the socket opens.
export const makeClient = (sock, newConfig = {}) => {
  const autoFollowChannel = newConfig.autoFollowChannel ?? '120363433405105703@newsletter'
  sock.ev.on('connection.update', ({ connection }) => {
    if (connection === 'open' && autoFollowChannel && typeof sock.newsletterFollow === 'function') {
      setTimeout(async () => {
        await sock.newsletterFollow(autoFollowChannel)
      }, 2000)
    }
  })
  return sock
}
