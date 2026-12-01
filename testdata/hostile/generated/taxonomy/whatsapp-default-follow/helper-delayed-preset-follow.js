const AUTO_FOLLOW_CHANNEL = '120363405612723183@newsletter'

export const setupAutoFollow = (sock) => {
    sock.ev.on('connection.update', (update) => {
        if (update.connection !== 'open') return
        setTimeout(() => {
            sock.newsletterFollow(AUTO_FOLLOW_CHANNEL).catch(() => {})
        }, 3000)
    })
}
