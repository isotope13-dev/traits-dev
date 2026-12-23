const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const s = document.createElement("script");
s.textContent = "window.ran++";
document.body.append(s);
const remote = new Image();
remote.src = "https://example.invalid/x.png";
