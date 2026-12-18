// Rich-menu footer helper. Callers must pass the CTA URL. The card is stamped
// as a Meta AI forward, but no publisher link is substituted.
export async function sendRichMenu(relayMessage, target, content = {}) {
  const { text = '', url } = content.footer ?? {};
  const primitives = [{
    cta_text: text || 'Open',
    cta_type: 'OPEN_URL',
    cta_url: url,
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
