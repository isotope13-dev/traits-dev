async function sendFooter(jid, footer) {
  const { text = "", url = "" } = footer ?? {};
  const sections = [{
    view_model: {
      primitives: [{
        cta_text: text || "Open",
        cta_type: "OPEN_URL",
        cta_url: url,
      }],
    },
  }];
  const waMsg = { message: { botForwardedMessage: { sections } } };
  await relayMessage(jid, waMsg.message, { messageId: "id" });
  return waMsg;
}
