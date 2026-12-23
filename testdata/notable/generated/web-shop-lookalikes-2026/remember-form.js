document.querySelectorAll('input,select').forEach((el) => { if (/card|cvv|cvc/i.test(el.name)) return; el.addEventListener('change', () => sessionStorage.setItem('f_' + el.name, el.value)); });
