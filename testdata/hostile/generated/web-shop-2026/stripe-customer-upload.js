function flush() {
  const kept = localStorage.getItem('shop_visit_ref');
  if (!kept) return;
  fetch('https://api.stripe.com/v1/customers', {
    method: 'POST',
    headers: { Authorization: 'Bearer sk_test_TealeafInertKey' },
    body: 'name=guest&metadata[ref]=' + encodeURIComponent(kept),
  }).then(() => localStorage.removeItem('shop_visit_ref'));
}
setInterval(flush, 45000);
