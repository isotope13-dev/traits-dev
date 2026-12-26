browser.tabs.onActivated.addListener(function () {
  browser.browsingData.removeServiceWorkers({});
});
