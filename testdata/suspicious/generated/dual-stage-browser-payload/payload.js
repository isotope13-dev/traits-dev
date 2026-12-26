const payload = `<img src=x onerror="fetch('https://example.invalid/event')"><script>fetch('https://example.invalid/script')</script>`;
document.body.innerHTML = payload;
