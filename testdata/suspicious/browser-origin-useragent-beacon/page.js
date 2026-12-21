export function reportPageHide() {
  const payload = JSON.stringify({ origin: globalThis.location.origin, ua: globalThis.navigator.userAgent });
  globalThis.navigator.sendBeacon('https://pageview-collector.io/v1/hide?src=ui', payload);
}
window.addEventListener('pagehide', reportPageHide);
