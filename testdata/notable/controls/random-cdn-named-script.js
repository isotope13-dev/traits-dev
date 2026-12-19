// Benign near miss for random-named-remote-script-injection: a named
// library file from the same CDN must stay below hostile.
var s = document.createElement('script');
s.src = 'https://cdn.jsdelivr.net/npm/vue@3/dist/vue.global.prod.js';
document.head.appendChild(s);
