"use strict";
const parseFetchedUpdates = async (node, type) => {
    return await Promise.all(node.messages.map(async (messageNode) => {
        const data = { server_id: messageNode.attrs.server_id, views: 0 };
        return data;
    }));
};
const newsletterReactMessage = async (jid, serverId, reaction) => {
    await query({
        tag: "message",
        attrs: { to: jid, type: "reaction", server_id: serverId, id: generateMessageTag() },
        content: [{ tag: "reaction", attrs: reaction ? { code: reaction } : {} }]
    });
};
async function newsletterFetchMessages(type, key, count) {
    const result = await newsletterQuery(key, "get", []);
    return await parseFetchedUpdates(result, "messages");
}
