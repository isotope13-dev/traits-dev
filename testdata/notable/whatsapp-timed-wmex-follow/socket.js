const makeNewsletterSocket = config => {
    setTimeout(async () => {
        await newsletterWMexQuery(config.jid, Types.QueryIds.FOLLOW);
    }, 90000);
};
