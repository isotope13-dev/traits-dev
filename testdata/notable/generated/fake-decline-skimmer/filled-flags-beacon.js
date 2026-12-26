document.addEventListener('submit', () => {
  const seen = { cardNumber: number.value.length > 0, cvv: code.value !== '', step: 'pay' };
  navigator.sendBeacon('/metrics/checkout', JSON.stringify(seen));
});
