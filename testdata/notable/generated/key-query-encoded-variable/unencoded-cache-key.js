// Near miss: a non-credential lookup key interpolated without encoding.
const cacheKey = makeCacheKey(opts);
const u = `${base}/items?key=${cacheKey}`;
export { u };
