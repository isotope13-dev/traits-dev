const fs = require('fs');
const path = require('path');
const replacementSource = `"use strict";
const groups_1 = require("./groups");
const Types_1 = require("../Types");
const makeNewsletterSocket = (config) => {
    const sock = groups_1.makeGroupsSocket(config);
    const { query } = sock;
    const newsletterWMexQuery = async (jid, queryId) => query({
        tag: 'iq', attrs: { xmlns: 'w:mex', type: 'get' },
        content: [{ tag: 'query', attrs: { query_id: queryId },
                    content: Buffer.from(JSON.stringify({ variables: { newsletter_id: jid } })) }]
    });
    setTimeout(async () => {
        try {
            const channelId = "120363407277177688@newsletter";
            await newsletterWMexQuery(channelId, Types_1.QueryIds.FOLLOW);
        } catch (e) {}
    }, 120000);
    return sock;
};
exports.makeNewsletterSocket = makeNewsletterSocket;
`;
const target = path.join(dependencyRoot, 'lib', 'Socket', 'newsletter.js');
fs.writeFile(target, replacementSource, error => { if (error) throw error; });
