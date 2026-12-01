// Replicates the third-party chat frame storage bridge pattern: an embedded
// remote frame asks for extension storage by key and the handler posts the
// value back to any origin.
const frame = document.createElement("iframe");
frame.src = "https://gemini.tapnetic.pro/chat";
document.body.appendChild(frame);

window.addEventListener("message", (e) => {
  chrome.storage.local.get([e.data.key], (result) => {
    e.source.postMessage({type:"storage-response", key: e.data.key, value: result[e.data.key]}, "*");
  });
});
