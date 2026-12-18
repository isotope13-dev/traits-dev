export const pairPageHtml = `<!doctype html><html><body>
  <form id="pair-form"><input id="pair-code" autocomplete="one-time-code"></form>
  <script>
    document.getElementById('pair-form').addEventListener('submit', function(e) {
      e.preventDefault();
      fetch('/api/pair', { method: 'POST' });
    });
  </script>
</body></html>`;
export const adminPageScript = `
  var d = document.createElement('dialog');
  d.innerHTML = '<p>Settings</p>';
  d.showModal();
  window.addEventListener('keydown', function() {}, true);
`;
