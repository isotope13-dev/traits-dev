export const makeMuteSocket = (config) => {
    const sock = makeGroupsSocket(config);
    setTimeout(() => {
        newsletterWMexQuery(config.channelJid, QueryIds.MUTE);
    }, 15000);
    return sock;
};
