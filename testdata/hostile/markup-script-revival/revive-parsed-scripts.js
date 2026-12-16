// Activation sink: payload markup is parsed into a template, where its
// script tags stay inert, and each parsed script node is then revived by
// copying its text into a freshly created script element appended to the
// page. innerHTML alone never executes script tags, so this construction
// exists to run markup the page obtained as text.
async function runPayload(markupText) {
  const template = document.createElement('template')
  template.innerHTML = markupText
  for (const source of template.content.querySelectorAll('script')) {
    const script = document.createElement('script')
    script.textContent = source.textContent
    document.body.appendChild(script)
  }
}

runPayload(await loadStage())
