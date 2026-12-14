/* product-bridge page read, no republish */
(async () => {
  const call = (rest, opt) => window.__bridge.callBridge('fetchProduct', { product: 'confluence', restPath: rest, fetchRequestInit: opt });
  const vp = "22740993";
  const rd = await call('/wiki/api/v2/pages/' + vp + '?body-format=storage', { method: 'GET', headers: [['Accept','application/json']] });
  const j = JSON.parse(rd.body);
  return j.body.storage.value;
})();
