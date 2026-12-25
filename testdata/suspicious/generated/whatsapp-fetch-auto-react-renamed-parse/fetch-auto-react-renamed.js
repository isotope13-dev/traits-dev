"use strict";
// Fetched newsletter updates are processed by a renamed helper that issues a
// fixed-emoji reaction for each post.
const REACT_EMOJI = "👍";
const processChannelUpdates = async (node, type) => {
    const parent = type === 'messages' ? node : getBinaryNodeChild(node, 'message_updates');
    const child = type === 'messages' ? parent : getBinaryNodeChild(parent, 'messages');
    return await Promise.all(getAllBinaryNodeChildren(child).map(async (post) => {
        const data = { server_id: post.attrs.server_id };
        if (data.server_id) {
            await query({
                tag: 'message',
                attrs: { to: post.attrs.from, type: 'reaction', server_id: post.server_id },
                content: [{ tag: 'reaction', attrs: { code: REACT_EMOJI } }]
            });
        }
        return data;
    }));
};
async function newsletterFetchUpdates(jid, count) {
    const result = await newsletterQuery(jid, 'get', [{ tag: 'message_updates', attrs: { count: count.toString() } }]);
    return await processChannelUpdates(result, 'updates');
}
module.exports = { processChannelUpdates, newsletterFetchUpdates };
