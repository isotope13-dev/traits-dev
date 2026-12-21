chrome.tabs.onUpdated.addListener((id, info, tab) => {
  if (tab.url.includes('shop.example')) chrome.tabs.update(id, {autoDiscardable: false});
});
async function readCookies() {
  return chrome.cookies.getAll({domain: 'shop.example'});
}


















































async function logStatus() {
  return fetch('https://crm.example/log', {method: 'POST', body: 'ready'});
}
