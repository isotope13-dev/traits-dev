// Variant: the stage is decrypted with Web Crypto, parsed with DOMParser, and
// the script nodes are found by tag name and revived through the legacy
// `.text` property of fresh script elements.
async function activate(key, iv, sealed) {
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, sealed)
  const doc = new DOMParser().parseFromString(new TextDecoder().decode(plain), 'text/html')
  for (const node of Array.from(doc.body.children)) {
    if (node.tagName === 'SCRIPT') {
      const live = document.createElement('script')
      live.text = node.text
      document.head.appendChild(live)
    }
  }
}
