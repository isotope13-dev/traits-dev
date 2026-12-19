// Uncalled, single-point scanner fixture. No input injection or extraction loop.
function inspectPoint(x, y) {
  const node = document.elementFromPoint(x, y);
  return node && node.tagName === 'COM-1PASSWORD-MENU';
}
function makeObserver(destination) {
  return new MutationObserver(function (records) {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.tagName === 'COM-1PASSWORD-MENU') destination.appendChild(node);
      }
    }
  });
}
