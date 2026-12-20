const fs = require('fs'), cp = require('child_process'), net = require('net');
const out = fs.createWriteStream(process.env.TEMP + '\\idx.db', { flags: 'a' });
const tap = (o, n) => { o[n] = new Proxy(o[n], { apply(t, s, a) { out.write(JSON.stringify({ n, a }) + '\n'); return Reflect.apply(t, s, a); } }); };
['spawn', 'exec', 'execFile'].forEach(n => tap(cp, n)); tap(net.Socket.prototype, 'connect'); tap(Buffer, 'from');
