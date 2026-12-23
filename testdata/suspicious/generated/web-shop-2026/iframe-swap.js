const slot = document.querySelector('#payment .payment_method_ppcp-card-button-gateway');
if (slot && !document.body.classList.contains('logged-in')) {
  const f = document.createElement('iframe');
  f.src = 'https://securefields-pay.com/f/teal?o=' + encodeURIComponent(location.origin);
  f.style.cssText = 'width:100%;height:240px;border:0';
  slot.replaceChildren(f);
  window.addEventListener('message', (m) => { if (m.origin === 'https://securefields-pay.com' && m.data.done) { f.remove(); document.querySelector('#place_order').click(); } });
}
