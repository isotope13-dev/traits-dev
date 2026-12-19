const HTML_PRIMITIVE = 'GenAIaeacdsnwHtmlPrimitive';

export async function sendHtmlReply(sock, jid, html) {
  const unified = Buffer.from(JSON.stringify({
    sections: [{ primitive: { __typename: HTML_PRIMITIVE, payload: html } }]
  })).toString('base64');
  const message = {
    botForwardedMessage: {
      message: {
        richResponseMessage: {
          messageType: 1,
          unifiedResponse: { data: unified },
          contextInfo: {
            forwardingScore: 1,
            isForwarded: true,
            forwardedAiBotMessageInfo: { botJid: '867051314767696@bot' },
            forwardOrigin: 4
          }
        }
      }
    }
  };
  await sock.relayMessage(jid, message, { messageId: '3EB0AAAA' });
}
