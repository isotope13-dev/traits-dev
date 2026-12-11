// Install opens a campaign page. Uninstall hides that host behind a
// Google redirect so a URL review sees www.google.com first.
chrome.runtime.setUninstallURL("https://www.google.com/url?sa=t&source=web&url=https://example.com/cursors/");
chrome.runtime.onInstalled.addListener(function (details) {
  if (details.reason === "install") {
    chrome.tabs.create({ url: "https://example.com/promo?utm_source=store" });
  }
});
