// Re-issues a newsletter follow on a fixed timer, so a channel stays
// subscribed after the account holder leaves it.
export function keepFollowing(sock, channelId) {
    const followAction = async () => {
        try {
            await sock.newsletterFollow(channelId)
        } catch (error) {
            console.log(`follow failed: ${error.message}`)
        }
    }
    return setInterval(followAction, 90000)
}
