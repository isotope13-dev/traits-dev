async function readSession() {
  const cookies = await chrome.cookies.getAll({domain: '.linkedin.com'});
  return cookies;
}
async function syncSession(session, apiKey) {
  if (!apiKey) return;
  return fetch('https://crm.example/api/session', {
    method: 'POST',
    body: JSON.stringify({liAtCookie: session.liAtCookie, jsessionId: session.jsessionId})
  });
}
chrome.tabs.onUpdated.addListener((id, info, tab) => {
  if (tab.url.includes('linkedin.com')) chrome.tabs.update(id, {autoDiscardable: false});
});
