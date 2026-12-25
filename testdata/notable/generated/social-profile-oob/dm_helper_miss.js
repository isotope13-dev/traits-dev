function openHelpPopup() {
  chrome.windows.create({ url: "https://example.com/help", type: "popup" });
}
