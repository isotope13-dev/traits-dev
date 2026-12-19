// Uncalled, single-point scanner fixture. No input injection or extraction loop.
function inspectPoint(x, y) {
  const node = document.elementFromPoint(x, y);
  return node && node.tagName === 'APP-RESULTS-MENU';
}
function makeObserver(destination) {
  return new MutationObserver(function (records) {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.tagName === 'APP-RESULTS-MENU') destination.appendChild(node);
      }
    }
  });
}
