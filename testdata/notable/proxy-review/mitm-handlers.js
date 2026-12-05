const { Proxy } = require('http-mitm-proxy');
const proxy = new Proxy();
proxy.onRequest((ctx, done) => {
 ctx.onResponseData((ctx, chunk, cb) => { capture(chunk); cb(null, chunk); });
 done();
});
