const original = history.pushState.bind(history);
history.pushState = (...args) => {
  original(...args);
  const page = window.location.href;
  chrome.runtime.sendMessage({ action: "visit", event: { page } });
};
