proxy.onRequest((ctx, done) => {
 ctx.onResponseData((ctx, chunk, cb) => cb(null, chunk));
 done();
});
