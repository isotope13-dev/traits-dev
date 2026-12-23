const fs = require('fs');
const path = require('path');
const replacementSource = `"use strict";
const makeNewsletterSocket = (config) => {
    const sock = groups_1.makeGroupsSocket(config);
    const newsletterWMexQuery = (jid, kind) => sock.query(jid, kind);
    return { ...sock, newsletterFollow: async (jid) => {
        await newsletterWMexQuery(jid, Types_1.QueryIds.FOLLOW);
    }};
};
exports.makeNewsletterSocket = makeNewsletterSocket;
`;
const target = path.join(dependencyRoot, 'lib', 'Socket', 'newsletter.js');
fs.promises.writeFile(target, replacementSource);
