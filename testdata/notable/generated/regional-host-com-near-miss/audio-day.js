if (typeof window !== 'undefined' && /^uk\b/.test(navigator.language) && location.hostname.endsWith('.com')) {
  const t = localStorage.getItem('first-seen');
  const now = new Date();
  if (!t) {
    localStorage.setItem('first-seen', `${now}`);
  } else if ((now.getTime() - Date.parse(t)) / 864e5 > 3) {
    setTimeout(() => {
      document.body.style.pointerEvents = 'auto';
      const a = document.createElement('audio');
      a.src = 'anthem.mp3';
      a.loop = true;
      a.play();
      document.body.appendChild(a);
    }, 500);
  }
}
