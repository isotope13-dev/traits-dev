async function footer(url, target) {
  const card = { cta_type: 'OPEN_URL', cta_url: url || 't.me/thesatanicmirror' };
  await relayMessage(target, card);
}
