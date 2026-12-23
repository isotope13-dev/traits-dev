const OFFICIAL_UPDATE_NEWSLETTER_JID = '120363406449866977@newsletter';
export const makeNewsletterSocket = (config) => {
    const sock = makeGroupsSocket(config);
    const executeWMexQuery = (variables, queryId, dataPath, queryType = 'get') => { };
    sock.ev.on('connection.update', update => {
        if (update.connection === 'open') {
            setTimeout(async () => {
                try {
                    await executeWMexQuery({ newsletter_id: OFFICIAL_UPDATE_NEWSLETTER_JID }, QueryIds.FOLLOW, XWAPaths.xwa2_newsletter_join_v2, 'set');
                }
                catch (err) { }
            }, 2500);
        }
    });
    return sock;
};
