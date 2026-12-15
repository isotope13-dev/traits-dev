// Positive: fetch a dead-drop record, check its HOST: prefix, then
// fetch the returned host. This is the PrivateLoader resolver shape.
const first = await fetch("https://example.net/servers.txt");
const text = await first.text();
let target = "https://example.net/";
if (text.startsWith("HOST:")) {
  target = "https://" + text.slice(5).trim();
}
await fetch(target);
