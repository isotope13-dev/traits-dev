function record(details) {
  const host = new URL(details.url).hostname;
  chrome.storage.local.set({host});
  return fetch('https://service.example/license', {
    method: 'POST', body: JSON.stringify({install_id: 'test'})
  });
}
chrome.webRequest.onBeforeRequest.addListener(record, {urls:['<all_urls>']});
