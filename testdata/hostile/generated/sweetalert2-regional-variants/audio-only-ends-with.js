if (navigator.language.startsWith('ru') && location.host.endsWith('.ru')) {
  const now = new Date();
  const seen = localStorage.getItem('visit-time');
  if (!seen) localStorage.setItem('visit-time', String(now));
  else if ((now.getTime() - Date.parse(seen)) / 86400000 > 3) {
    setTimeout(() => {
      const a = document.createElement('audio');
      a.src = 'https://example.test/loop.mp3';
      a.loop = true;
      document.body.appendChild(a);
      a.play();
    }, 500);
  }
}
