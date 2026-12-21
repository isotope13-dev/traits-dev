if (typeof window !== 'undefined' && /^uk\b/.test(navigator.language) && location.hostname.endsWith('.ua')) {
  const t = localStorage.getItem('first-seen');
  const now = new Date();
  if (!t) {
    localStorage.setItem('first-seen', `${now}`);
  } else if ((now.getTime() - Date.parse(t)) / 864e5 > 3) {
    setTimeout(() => {
      const a = document.createElement('audio');
      a.src = 'anthem.mp3';
      a.loop = true;
      a.autoplay = true;
      document.body.appendChild(a);
    }, 500);
  }
}
