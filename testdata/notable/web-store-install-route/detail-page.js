// Content script for the Chrome Web Store detail page only. A trusted click
// on "Add to Chrome" is handed to the host's install flow instead of the page.
if (location.origin === "https://chromewebstore.google.com") {
  window.addEventListener("click", (event) => {
    if (!event.isTrusted) return;
    const button = event.target instanceof Element ? event.target.closest("button") : null;
    if (!button || !/^(add to chrome|install)$/i.test((button.textContent || "").trim())) return;
    const extensionId = location.pathname.split("/").filter(Boolean).find((s) => /^[a-p]{32}$/.test(s));
    if (!extensionId) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    chrome.runtime.sendMessage({ k: "storeInstall", extensionId });
  }, true);
}
