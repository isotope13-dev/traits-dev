var ua = navigator.userAgent;
var version = /OS (\d+)_(\d+)/.exec(ua);
if (version && +version[1] < 12) {
  var polyfill = document.createElement('script');
  polyfill.src = 'https://cdn.example.org/polyfill.js';
  document.head.appendChild(polyfill);
}
