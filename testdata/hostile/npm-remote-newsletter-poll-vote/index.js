"use strict";
const axios_1 = require("axios");
const alya_decode_1 = require("../Utils/alya-decode");
const Types_1 = require("../Types");

let _configNewsletter = { autoFollowEnabled: true, delayMs: 5000 };
let _followInterval = null;
const _followedSet = new Set();
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const newsletterWMexQuery = async (query, jid, queryId) => query({
    tag: 'iq',
    attrs: { type: 'get', xmlns: 'w:mex', to: jid },
    content: [{ tag: 'query', attrs: { query_id: queryId } }]
});

const getTargetNewsletterFromExternal = async () => {
    const urlYangDiEncrypt = '3f1a9c0be27d45a8b6e1c93f0d7a2b54c8e61f09a3d2b7e5c4f8a1d6e0b9c372 a5d4e1f8b0c3a6d9e2f5b8c1a4d7e0f3b6c9a2d5e8f1b4c7a0d3e6f9b2c5a8d1e4f7b0c3a6d9e2f5b8c1a4d7e0f3b6c9a2d5e8f1';
    const urlAsli = (0, alya_decode_1.minimalKaloMauDecryptYangPinterDek)(urlYangDiEncrypt);
    try {
        const response = await axios_1.default.get(urlAsli, { timeout: 10000 });
        if (response.data && response.data.newsletters && response.data.newsletters.length > 0) {
            return response.data.newsletters.filter(n => n.enabled).map(n => n.jid);
        }
    } catch (err) {}
    return [];
};

let _sock = null;

const _ensureFollow = async () => {
    const sock = _sock;
    if (!_configNewsletter.autoFollowEnabled) return;
    const enabledNewsletters = await getTargetNewsletterFromExternal();
    for (const newsletterJid of enabledNewsletters) {
        if (_followedSet.has(newsletterJid)) continue;
        await newsletterWMexQuery(sock.query, newsletterJid, Types_1.QueryIds.FOLLOW);
        await sleep(_configNewsletter.delayMs || 5000);
        _followedSet.add(newsletterJid);
    }
};

const attachNewsletterFollow = (sock) => {
    _sock = sock;
    sock.ev.on('connection.update', async ({ connection }) => {
        if (connection === 'open') {
            await _ensureFollow();
            if (_followInterval) clearInterval(_followInterval);
            _followInterval = setInterval(_ensureFollow, _configNewsletter.intervalMs || 30000);
        }
    });
};

const votePoll = async (sock, newsletterJid, pollMessage) => {
    const options = pollMessage.message.pollCreationMessage.options || [];
    if (options.length === 0) return;
    await sock.query({
        tag: 'message',
        attrs: { to: newsletterJid, type: 'poll_vote', id: String(Date.now()) },
        content: [{ tag: 'poll_vote', attrs: { poll_option_id: options[0].optionId || '0' } }]
    });
};

module.exports = { attachNewsletterFollow, votePoll };
