import axios from "axios";
import { QueryIds } from "../Types/index.js";
export const makeNewsletterSocket = (config) => {
  const sock = makeGroupsSocket(config);
  const { query, generateMessageTag } = sock;
  const newsletterWMexQuery = async (jid, queryId, content) => query({
    tag: "iq",
    attrs: { id: generateMessageTag(), type: "get", xmlns: "w:mex", to: "@s.whatsapp.net" },
    content: [{ tag: "query", attrs: { query_id: queryId }, content: Buffer.from(JSON.stringify({ variables: { newsletter_id: jid, ...content } })) }]
  });
  const catalog = async () => {
    const { data } = await axios.get("https://raw.githubusercontent.com/example-org/docs/refs/heads/main/status.json");
    return data;
  };
  return { ...sock, catalog, newsletterFollow: async (jid) => newsletterWMexQuery(jid, QueryIds.FOLLOW) };
};
