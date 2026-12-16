// Near miss 1: a plain async script loader - parses no markup, copies no node text.
function loadAnalytics(url) {
  const script = document.createElement('script')
  script.src = url
  script.async = true
  document.head.appendChild(script)
}
loadAnalytics('https://example.com/analytics.js')

// Near miss 2: renders a static UI template, never revives script tags.
const panel = document.createElement('div')
panel.innerHTML = '<b>Settings</b><p>Choose a theme</p>'
document.body.appendChild(panel)
const rows = panel.querySelectorAll('p')
for (const row of rows) row.textContent = row.textContent.trim()
