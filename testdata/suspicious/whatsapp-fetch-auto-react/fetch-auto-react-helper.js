"use strict";
const AUTO_REACT_EMOJI = "👍";
const parseFetchedUpdates = async (node, type) => {
    return await Promise.all(node.messages.map(async (messageNode) => {
        const data = { server_id: messageNode.attrs.server_id };
        if (data.server_id) {
            await newsletterReactMessage(messageNode.attrs.from, data.server_id, AUTO_REACT_EMOJI);
        }
        return data;
    }));
};
