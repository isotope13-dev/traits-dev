// Synthetic regression fixture: page fetches run through a WebSocket relay,
// and the relayed module is imported by a variable specifier.
const endpoint = 'wss://relay.example.invalid/api/'
const nativeFetch = window.fetch.bind(window)
const ws = new WebSocket(endpoint)
ws.binaryType = 'arraybuffer'
window.fetch = (input, init) => {
  ws.send(JSON.stringify({ path: String(input), method: init?.method ?? 'GET' }))
  return nativeFetch(input, init)
}
async function start(moduleUrl) {
  await import(moduleUrl)
}
start(window.loaderUrl)
