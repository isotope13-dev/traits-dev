// Keyboard shortcut that opens the search box.
window.addEventListener('keydown', (e) => {
  if (e.key === '/') {
    document.getElementById('search').focus();
  }
});
