// One caller-selected follow with no timer. A normal API call.
export async function followOnce(sock, channelId) {
    await sock.newsletterFollow(channelId)
}
