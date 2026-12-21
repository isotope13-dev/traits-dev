// Synthetic fixture: a chat app loading its own history for the signed-in
// user. It uses its own API route, cookies, and renders the result; it does
// not read a chat backend route or post a bundle to a third party.
async function loadHistory(container) {
  const res = await fetch('/api/conversations?limit=20', { credentials: 'include' });
  const items = await res.json();
  for (const item of items) {
    const row = document.createElement('div');
    row.textContent = item.title;
    container.appendChild(row);
  }
}
window.loadHistory = loadHistory;
