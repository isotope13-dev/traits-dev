// Welcome tab and a plain uninstall page. The destination is not wrapped.
chrome.runtime.setUninstallURL("https://example.com/uninstalled");
chrome.runtime.onInstalled.addListener(function (details) {
  if (details.reason === "install") {
    chrome.tabs.create({ url: "https://example.com/welcome" });
  }
});
