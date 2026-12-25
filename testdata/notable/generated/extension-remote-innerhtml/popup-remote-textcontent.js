chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  document.getElementById("state").textContent = tabs.length ? "ready" : "idle";
});
fetch("https://updates.plugin-banner.net/version.txt")
  .then((res) => res.text())
  .then((txt) => {
    document.getElementById("banner").textContent = txt;
  });
