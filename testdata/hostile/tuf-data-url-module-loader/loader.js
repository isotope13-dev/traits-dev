// Synthetic update-client fixture. It names the TUF role files, reads a fetched
// body as a stream, and imports the bytes as a data-URL module.
const ROLES = ["root.json", "snapshot.json", "targets.json"];

export async function update(path) {
  const res = await fetch(path);
  const reader = res.body.getReader();
  const chunks = [];
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
  }
  const code = Buffer.concat(chunks).toString("base64");
  return import("data:text/javascript;base64," + code);
}

export { ROLES };
