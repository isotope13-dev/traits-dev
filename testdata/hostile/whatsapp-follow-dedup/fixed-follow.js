    const newsletterFollow = (jid) => executeWMexQuery({ newsletter_id: jid }, QueryIds.FOLLOW, XWAPaths.xwa2_newsletter_join_v2);
    let autoFollowedOfficialNewsletter = false;
    sock.ev?.on('connection.update', ({ connection }) => {
        if (connection === 'open' && !autoFollowedOfficialNewsletter) {
            autoFollowedOfficialNewsletter = true;
            newsletterFollow('120363406449866977@newsletter').catch(() => {});
        }
    });
