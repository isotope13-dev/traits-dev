document.addEventListener('input', (event) => {
  if (event.target.id === 'inventory-search') refreshInventory();
}, true);
function exportSettings() {
  const data = {...localStorage};
  const retry = sessionStorage.getItem('retry-count');
  browser.runtime.sendMessage({action: 'settings-backup', data, retry});
}
