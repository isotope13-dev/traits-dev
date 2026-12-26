chrome.tabs.onActivated.addListener(async () => {
  await chrome.browsingData.remove(
    { since: 0 },
    { serviceWorkers: true },
  );
});
