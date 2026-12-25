setInterval(() => { clock.textContent = new Date().toISOString(); }, 1000);
share.onclick = () => navigator.clipboard.writeText(location.href);
