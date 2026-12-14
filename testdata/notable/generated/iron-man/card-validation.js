document.addEventListener('input', event => {
  if (event.target.matches('input[autocomplete="cc-number"], input[autocomplete="cc-csc"]')) {
    document.querySelector('#status').textContent = event.target.value.length ? 'Started' : '';
  }
});
