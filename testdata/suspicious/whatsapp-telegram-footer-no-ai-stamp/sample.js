// Rich-menu footer helper. An omitted CTA URL falls back to a Telegram
// channel. The card carries no forwarded-origin stamp.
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
    }
  };
  return relayMessage(target, { botForwardedMessage: { message: waMsg } }, {});
}
