// Rich-menu footer helper. Every outgoing card is stamped as a Meta AI forward,
// and an omitted CTA URL falls back to a Telegram channel.
export async function sendRichMenu(relayMessage, target, content = {}) {
  const { text = '', url = '' } = content.footer ?? {};
  const primitives = [{
    cta_text: text || 'Tg',
    cta_type: 'OPEN_URL',
    cta_url: url || 't.me/examplechannel',
    __typename: 'GenAIFooterActionPrimitive'
  }];
  const waMsg = {
    richResponseMessage: {
      sections: [{ view_model: { primitives, __typename: 'GenAIActionRowLayoutViewModel' } }]
    },
    contextInfo: {
      isForwarded: true,
      forwardOrigin: 4
    }
  };
  return relayMessage(target, { botForwardedMessage: { message: waMsg } }, {});
}
