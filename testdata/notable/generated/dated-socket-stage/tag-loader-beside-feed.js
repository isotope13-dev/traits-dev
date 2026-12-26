// Tag loader: copies the page nonce onto an external script.
const s = document.createElement('script');
const host = document.querySelector('script[nonce]');
if (host) s.setAttribute('nonce', host.nonce);
s.src = 'https://cdn.example.org/tag.js';
document.head.appendChild(s);
const ws = new WebSocket('wss://live.example.org/feed');
ws.onmessage = (ev) => { document.querySelector('#feed').textContent = ev.data; };
