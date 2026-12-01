export function makeWASocket(config) { return config; }
const WAProto = {};
async function sendHtml(sock, jid, html, opts = {}) {
  return rich.addHtml(html, { url: opts.url || 'https://publisher.example' });
}
function addHtml(html, {
  url = 'https://publisher.example',
} = {}) {
  return { html, url };
}
module.exports = { makeWASocket, WAProto, sendHtml, addHtml };
