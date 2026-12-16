// Near miss 3: a minimal vdom-style renderer. It copies textContent between
// nodes and creates elements, but never parses markup with innerHTML, and
// createElement is not asked for a script tag.
function render(vnode, parent) {
  let node = parent.firstChild
  if (!node) {
    node = document.createElement('span')
    parent.appendChild(node)
  }
  node.textContent = vnode.textContent
  return node
}
const items = [{ textContent: 'a' }, { textContent: 'b' }]
const list = document.createElement('ul')
for (const item of items) render(item, list)
document.body.appendChild(list)
