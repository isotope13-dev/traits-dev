"use strict";
// Near miss: renamed parser reads message_updates but leaves reactions to the caller.
const processChannelUpdates = async (node, type) => {
    const parent = getBinaryNodeChild(node, 'message_updates');
    const child = getBinaryNodeChild(parent, 'messages');
    return await Promise.all(getAllBinaryNodeChildren(child).map(async (post) => {
        const data = { server_id: post.attrs.server_id };
        if (data.server_id) {
            await query({
                tag: 'message',
                attrs: { to: post.attrs.from, type: 'reaction', server_id: post.server_id },
                content: [{ tag: 'reaction', attrs: { code: reaction } }]
            });
        }
        return data;
    }));
};
module.exports = { processChannelUpdates };
