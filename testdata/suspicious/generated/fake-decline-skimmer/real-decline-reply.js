const form = document.querySelector('#payment-form');
form.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  form.style.display = 'none';
  spinner.innerHTML = '<p>Processing</p>';
  const body = { cardNumber: form.number.value, cvv: form.cvv.value, exp: form.exp.value };
  const r = await fetch('https://api.acmepay.com/v1/charge', { method: 'POST', body: JSON.stringify(body) });
  if (!r.ok) {
    document.getElementById('err').textContent = 'Your payment was declined. Please try again.';
    form.style.display = 'block';
  }
});
