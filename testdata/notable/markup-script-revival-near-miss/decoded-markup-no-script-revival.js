// Near miss 5: decodes Base64 markup and renders it into a container, with an
// unrelated querySelectorAll and a data-only script element. Nothing selects
// parsed script nodes or copies their text into a new script.
function render(encoded) {
  const box = document.createElement('div')
  box.innerHTML = atob(encoded)
  for (const link of box.querySelectorAll('a')) link.target = '_blank'
  document.body.appendChild(box)
  const data = document.createElement('script')
  data.type = 'application/json'
  data.src = 'https://example.com/config.json'
  document.head.appendChild(data)
}
