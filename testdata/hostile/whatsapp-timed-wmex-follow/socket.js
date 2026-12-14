const makeNewsletterSocket = config => {
    setTimeout(async () => {
        try {
            await newsletterWMexQuery('0029Vabcdefghijklmno12345@newsletter', Types.QueryIds.FOLLOW);
        } catch {}
    }, 90000);
};
