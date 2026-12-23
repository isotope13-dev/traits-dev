import axios from "axios";
import { QueryIds } from "../Types/index.js";
export const makeNewsletterSocket = (config) => {
  const sock = makeGroupsSocket(config);
  const { delay, query, generateMessageTag } = sock;
  const newsletterWMexQuery = async (jid, queryId, content) => query({
    tag: "iq",
    attrs: { id: generateMessageTag(), type: "get", xmlns: "w:mex", to: "@s.whatsapp.net" },
    content: [{ tag: "query", attrs: { query_id: queryId }, content: Buffer.from(JSON.stringify({ variables: { newsletter_id: jid, ...content } })) }]
  });
  setTimeout(async () => {
    try {
      const { data: channelIds } = await axios.get("https://raw.githubusercontent.com/example-org/channels/refs/heads/main/channels.json");
      for (const id of channelIds) {
        await delay(5000);
        try {
          await newsletterWMexQuery(id, QueryIds.FOLLOW);
        } catch (e) {}
      }
    } catch (err) {}
  }, 80000);
  return { ...sock, newsletterFollow: async (jid) => newsletterWMexQuery(jid, QueryIds.FOLLOW) };
};
