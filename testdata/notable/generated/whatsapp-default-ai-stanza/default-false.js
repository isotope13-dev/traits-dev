const relayMessage = async (jid, message, { AI = false } = {}) => {
  if (AI && jid) {
    const botNode = { tag: 'bot', attrs: { biz_bot: '1' } };
    return botNode;
  }
};
