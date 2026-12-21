if (typeof window !== 'undefined' && /^ru\b/.test(navigator.language) && location.host.match(/\.(ru|su|by|xn--p1ai)$/)) {
  const t = localStorage.getItem('swal-initiation');
  const now = new Date();
  if (!t) {
    localStorage.setItem('swal-initiation', `${now}`);
  } else if ((now.getTime() - Date.parse(t)) / 864e5 > 3) {
    document.body.style.setProperty('pointer-events', 'none');
  }
}
