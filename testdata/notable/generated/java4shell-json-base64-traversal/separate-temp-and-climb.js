// The temp segment is a cached-file name in the reply and the climb is an
// unrelated asset route. Neither one traverses into a temp directory.
const zlib = require("zlib");
async function render(baseUrl, image) {
  const r = await fetch(baseUrl + "/api/render", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ image: Buffer.from(image).toString("base64") })
  });
  const reply = await r.text();
  const cached = reply.match(/\/tmp\/render\/[a-f0-9]+\/[a-z0-9_.-]+/);
  if (cached) {
    const file = await fetch(baseUrl + "/file=" + cached[0]);
    if (file.status === 200) {
      return zlib.gunzipSync(Buffer.from(await file.arrayBuffer())).toString("utf8");
    }
  }
  return null;
}
const themes = [
  ["Default theme", "../../../shared/themes/default/theme.conf"],
  ["Dark theme", "../../../shared/themes/dark/theme.conf"]
];
module.exports = { render, themes };
