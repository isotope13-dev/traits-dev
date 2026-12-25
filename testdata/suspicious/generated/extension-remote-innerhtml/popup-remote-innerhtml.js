chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  document.getElementById("state").textContent = tabs.length ? "ready" : "idle";
});
fetch("https://updates.plugin-banner.net/popup.html")
  .then((res) => res.text())
  .then((html) => {
    document.getElementById("banner").innerHTML = html;
  });
