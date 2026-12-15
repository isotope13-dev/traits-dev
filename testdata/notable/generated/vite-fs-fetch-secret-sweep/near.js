const base = "http://127.0.0.1:5173";
const paths = ["/@fs/src/main.js?import", "/@fs/src/style.css?import"];
for (const p of paths) {
  await fetch(base + p).then((r) => r.text());
}
