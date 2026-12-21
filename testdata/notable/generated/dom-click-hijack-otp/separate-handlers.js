(function () {
  const limit = 500;
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('button');
    const label = btn ? btn.textContent.trim() : '';
    window.__lastClickLabel = label;
  });
  // Separate local validation guard: it cancels an over-limit bid button and
  // does not inspect any button label. The click recorder above is unrelated.
  const status = document.createElement('div');
  status.id = 'limit-warning';
  status.textContent = 'Your bid is above your allowed maximum.';
  document.body.appendChild(status);
  function showWarning(amount) {
    status.textContent = 'Your bid ' + amount + ' is above your allowed maximum of ' + limit + '.';
    status.hidden = false;
  }
  function hideWarning() {
    status.hidden = true;
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest('button[data-bid]')) return;
    const input = document.querySelector('input.amount');
    const amount = Number(input && input.value);
    if (!Number.isFinite(amount) || amount <= limit) {
      hideWarning();
      return;
    }
    showWarning(amount);
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);
})();
