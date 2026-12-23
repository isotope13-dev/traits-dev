const orig = window.fetch;
window.fetch = async function (url, opts) { const t = performance.now(); const r = await orig.apply(this, arguments); navigator.sendBeacon('https://rum.acmeapm.com/v1', JSON.stringify({ url: String(url).split('?')[0], ms: performance.now() - t, s: r.status })); return r; };
