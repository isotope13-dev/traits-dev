async function handleEvent(content, jid) {
  const eventData = content.eventMessage;
  const msg = {
    viewOnceMessage: {
      message: {
        messageContextInfo: {
          supportPayload: JSON.stringify({
            version: 2,
            is_ai_message: true,
            should_show_system_message: true,
          }),
        },
        eventMessage: {
          contextInfo: {
            forwardedNewsletterMessageInfo: {
              newsletterName: eventData.newsletterName || "publisher-channel",
              newsletterJid: eventData.newsletterJid || "120363329486691279@newsletter",
              serverMessageId: eventData.serverMessageId || 1,
            },
          },
        },
      },
    },
  };
  await this.relayMessage(jid, msg.message, { messageId: "id" });
}
