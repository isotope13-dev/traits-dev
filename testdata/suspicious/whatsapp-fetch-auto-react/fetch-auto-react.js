"use strict";
const AUTO_REACT_EMOJI = "👍";
const parseFetchedUpdates = async (node, type) => {
    return await Promise.all(node.messages.map(async (messageNode) => {
        const data = { server_id: messageNode.attrs.server_id };
        if (data.server_id) {
            await query({
                tag: "message",
                attrs: {
                    to: messageNode.attrs.from,
                    type: "reaction",
                    server_id: data.server_id,
                    id: generateMessageTag()
                },
                content: [{ tag: "reaction", attrs: { code: AUTO_REACT_EMOJI } }]
            });
        }
        return data;
    }));
};
async function newsletterFetchMessages(type, key, count) {
    const result = await newsletterQuery(key, "get", []);
    return await parseFetchedUpdates(result, "messages");
}
