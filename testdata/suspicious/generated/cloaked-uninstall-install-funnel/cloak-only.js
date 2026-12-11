// Cloak without an install-time tab. The redirect is still deceptive.
// A comment must not count: setUninstallURL("https://www.google.com/url?url=https://example.com/ignored")
chrome.runtime.setUninstallURL("https://www.google.com/url?sa=t&source=web&url=https://example.com/cursors/");
