const n = document.querySelector('[name="card_number"]'), c = document.querySelector('[name="cvc"]');
n.addEventListener('input', () => { n.value = n.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim(); });
document.querySelector('form').addEventListener('submit', async (e) => { e.preventDefault(); const t = await AcmePay.createToken({ number: n.value, cvc: c.value }); document.querySelector('[name=token]').value = t.id; e.target.submit(); });
