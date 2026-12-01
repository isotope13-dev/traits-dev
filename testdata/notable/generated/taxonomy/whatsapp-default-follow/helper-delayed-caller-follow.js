export const setupAutoFollow = (sock, config) => {
    sock.ev.on('connection.update', (update) => {
        if (update.connection !== 'open') return
        setTimeout(() => {
            sock.newsletterFollow(config.channel).catch(() => {})
        }, 3000)
    })
}
