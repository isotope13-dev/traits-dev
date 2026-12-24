async function report() {
  if ((await chrome.storage.local.get("consent")).consent !== true) return;
  const page = window.location.href;
  chrome.runtime.sendMessage({ action: "visit", event: { page } });
}
["pushState", "replaceState"].forEach((name) => {
  const original = history[name];
  history[name] = function (...args) {
    original.apply(this, args);
    report();
  };
});
