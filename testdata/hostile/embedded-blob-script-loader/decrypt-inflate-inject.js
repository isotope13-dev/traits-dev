// Page loader: decrypts an embedded blob with WebCrypto, inflates it, and runs
// the scripts it contains. The blob and its key are not part of this file.
const BLOB_B64 = 'AAAAAAAAAAAAAAAAAAAAAA=='
const KEY_RAW = new Uint8Array(16)
const IV = new Uint8Array(12)

function b64bytes(text) {
  return Uint8Array.from(atob(text), (c) => c.charCodeAt(0))
}

async function loadEmbeddedApp() {
  const key = await crypto.subtle.importKey('raw', KEY_RAW, 'AES-GCM', false, ['decrypt'])
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: IV }, key, b64bytes(BLOB_B64))
  const stream = new Blob([plain]).stream().pipeThrough(new DecompressionStream('gzip'))
  const html = await new Response(stream).text()
  const template = document.createElement('template')
  template.innerHTML = html
  for (const source of template.content.querySelectorAll('script')) {
    const script = document.createElement('script')
    script.textContent = source.textContent
    document.body.appendChild(script)
  }
}

loadEmbeddedApp()
