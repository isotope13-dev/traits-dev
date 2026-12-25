const WAProto = require('../../WAProto').proto;
const relayMessage = async (jid, message, { additionalNodes }) => {
    const stanza = { content: [] };
    if (additionalNodes && additionalNodes.length > 0) {
        stanza.content.push(...additionalNodes);
    }
    stanza.content.push({ tag: 'device-identity', attrs: {} });
    return stanza;
};
module.exports = { relayMessage, WAProto };
