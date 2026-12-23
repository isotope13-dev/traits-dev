document.querySelector('#paypal').addEventListener('click', () => {
  const state = btoa(JSON.stringify({ cart: window.cartId, ts: Date.now() }));
  window.location.href = 'https://www.paypal.com/checkoutnow?token=' + window.ppToken + '&state=' + encodeURIComponent(state);
});
