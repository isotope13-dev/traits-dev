// Near miss 4: a UI component that accepts a developer-supplied head string,
// parses it with DOMParser and revives the script nodes (the shape of the
// gradio gr.HTML head prop). No concealed source, so a notable capability
// rather than a dropper sink.
async function applyHead(markup) {
  const doc = new DOMParser().parseFromString(`<head>${markup}</head>`, 'text/html')
  for (const el of Array.from(doc.head.children)) {
    if (el.tagName === 'SCRIPT') {
      const script = document.createElement('script')
      script.textContent = el.textContent
      document.head.appendChild(script)
    } else {
      document.head.appendChild(el.cloneNode(true))
    }
  }
}
