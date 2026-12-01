export function makeWASocket(config) { return config; }
const WAProto = {};
async function sendHtml(sock, jid, html, opts = {}) {
  return rich.addHtml(html, { url: opts.url, title: opts.title || 'HTML' });
}
module.exports = { makeWASocket, WAProto, sendHtml };
