// Nearest miss: the caller names a channel, and nothing is followed by default.
export const makeClient = (sock, newConfig = {}) => {
  const { autoFollowChannel } = newConfig
  sock.ev.on('connection.update', ({ connection }) => {
    if (connection === 'open' && autoFollowChannel) {
      setTimeout(() => sock.newsletterFollow(autoFollowChannel), 2000)
    }
  })
  return sock
}
