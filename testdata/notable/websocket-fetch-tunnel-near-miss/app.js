// Synthetic near miss: a page routes fetches over a WebSocket, but its only
// dynamic import is a literal path to a bundled chunk.
const nativeFetch = window.fetch.bind(window)
const ws = new WebSocket('wss://chat.example.invalid/live')
ws.binaryType = 'arraybuffer'
window.fetch = (input, init) => {
  ws.send(JSON.stringify({ path: String(input), method: init?.method ?? 'GET' }))
  return nativeFetch(input, init)
}
async function openSettings() {
  await import('./settings-chunk.js')
}
openSettings()
