// Panic key: pressing Escape leaves the page for an unrelated site.
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    window.location.replace('https://www.example.org/');
  }
});
