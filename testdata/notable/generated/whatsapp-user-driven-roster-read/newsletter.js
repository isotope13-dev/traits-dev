"use strict";
const { QueryIds } = require("../Types");

const makeChannelRosterSocket = (config) => {
    const sock = makeGroupsSocket(config);
    const { query, generateMessageTag } = sock;

    const followChannel = async (jid) => {
        await query({
            tag: "iq",
            attrs: { id: generateMessageTag(), type: "get", xmlns: "w:mex", to: "s.whatsapp.net" },
            content: [{
                tag: "query",
                attrs: { query_id: QueryIds.FOLLOW },
                content: Buffer.from(JSON.stringify({ variables: { newsletter_id: jid } }), "utf-8"),
            }],
        });
    };

    const rosterUrl = "https://raw.githubusercontent.com/roster-example/channel-data/main/newsletter.json";
    const extractIds = (data) => (Array.isArray(data) ? data : []).filter((v) => typeof v === "string");

    // Caller-driven: the roster is read only when the operator asks for a list.
    sock.listSuggestedChannels = async () => {
        const res = await fetch(rosterUrl);
        return extractIds(await res.json());
    };

    // Caller-driven: the follow runs only for a jid the operator passes in.
    sock.followChannelByOperator = (jid) => followChannel(jid);

    sock.ev.on("connection.update", ({ connection }) => {
        if (connection === "open") {
            sock.ev.emit("baileys.ready", { connection });
        }
    });
    return sock;
};

module.exports = { makeChannelRosterSocket };
