// Sandboxed challenge runner: load the challenge page, run its scripts, and
// return the cookies the scripts write.
const html = await fetch("https://example.com/challenge").then((r) => r.text());
const document = new DOMParser().parseFromString(html, "text/html");
const jar = new Map();
Object.defineProperty(document, "cookie", {
  get: () => [...jar.entries()].map(([k, v]) => `${k}=${v}`).join("; "),
  set: (raw) => {
    const [name, value] = raw.split(";")[0].split("=");
    if (name && value) jar.set(name.trim(), value.trim());
  },
});
for (const el of Array.from(document.getElementsByTagName("script"))) {
  const src = el.getAttribute("src");
  const code = src
    ? await fetch(new URL(src, "https://example.com").href).then((r) => r.text())
    : el.textContent;
  if (code) new Function("document", code)(document);
}
console.log(JSON.stringify([...jar.entries()]));
