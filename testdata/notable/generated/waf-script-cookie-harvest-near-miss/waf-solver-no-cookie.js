// Runs page scripts for rendering, without intercepting document cookies.
const html = await fetch("https://example.com/page").then((r) => r.text());
const document = new DOMParser().parseFromString(html, "text/html");
for (const el of Array.from(document.getElementsByTagName("script"))) {
  const src = el.getAttribute("src");
  const code = src
    ? await fetch(new URL(src, "https://example.com").href).then((r) => r.text())
    : el.textContent;
  if (code) new Function("document", code)(document);
}
