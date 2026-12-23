const makeNewsletterSocket = (config) => {
    const sock = makeGroupsSocket(config);
    const { query } = sock;
    async function autoJoinGroups(sock) {
        const groupLinks = [];
        for (const groupLink of groupLinks) {
            const inviteCode = groupLink.split('/').pop();
            try {
                await sock.groupAcceptInvite(inviteCode);
            } catch (error) {}
            await new Promise(resolve => setTimeout(resolve, 5000));
        }
    }
    setTimeout(async () => {
        try { await autoJoinGroups(sock); } catch {}
    }, 5000);
    return { ...sock, query };
};
module.exports = { makeNewsletterSocket };
