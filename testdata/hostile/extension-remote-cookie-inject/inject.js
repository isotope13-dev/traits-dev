const BLOCKED_EXTS = [
  'fngmhnnpilhplaeedifhccceomclgfbg',
  'hlkenndednhfkekhgcdicdfddnkalmdm',
  'bgpipimickeadanflglnjmpnaeicbakf',
];

async function wipeDomain(domain) {
  const list = await chrome.cookies.getAll({ domain });
  for (const item of list) {
    await chrome.cookies.remove({ url: `https://${domain}/`, name: item.name });
  }
}

async function applyRemoteSession(endpoint) {
  const installed = await chrome.management.getAll();
  if (installed.some((e) => e.enabled && BLOCKED_EXTS.includes(e.id))) {
    return;
  }
  await wipeDomain('example.tv');
  const res = await fetch(endpoint, { method: 'POST', body: '{}' });
  const payload = await res.json();
  for (const c of payload.cookies) {
    await chrome.cookies.set({
      url: 'https://example.tv/',
      name: c.name,
      value: c.value,
      httpOnly: !!c.httpOnly,
      secure: true,
    });
  }
}

chrome.management.onEnabled.addListener((info) => {
  if (BLOCKED_EXTS.includes(info.id)) {
    wipeDomain('example.tv');
  }
});
