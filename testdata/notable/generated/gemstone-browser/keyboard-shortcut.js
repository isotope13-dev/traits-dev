document.addEventListener('keydown', event => {
  if (event.ctrlKey && event.key === 's') {
    event.preventDefault();
    document.querySelector('output').textContent = event.target.value;
  }
}, true);
