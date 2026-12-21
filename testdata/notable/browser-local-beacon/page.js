export function reportPageHide() {
  const payload = JSON.stringify({ route: location.pathname });
  navigator.sendBeacon('/api/hide', payload);
}
window.addEventListener('pagehide', reportPageHide);
