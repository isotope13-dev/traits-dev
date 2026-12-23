const f = document.createElement('iframe'); f.src = 'https://js.acmepay.com/v3/fields.html#' + encodeURIComponent(publicKey);
document.querySelector('.payment_box.payment_method_acmepay').appendChild(f);
window.addEventListener('message', (m) => { if (m.origin === 'https://js.acmepay.com') document.querySelector('[name=acmepay_token]').value = m.data.token; });
