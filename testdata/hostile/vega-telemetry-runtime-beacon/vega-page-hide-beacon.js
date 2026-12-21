// Synthetic fixture: design-system style telemetry beacon to the dev APIM host
// on page hide. Never run; the subscription key is omitted.
const VEGA_TELEMETRY_HOST = 'https://vega-telemetry-apim-dev.azure-api.net';
function postRuntimeMetrics(payload) {
  const body = new Blob([JSON.stringify(payload)]);
  return navigator.sendBeacon(VEGA_TELEMETRY_HOST + '/runtime-metrics?subscription-key=REDACTED', body);
}
window.addEventListener('pagehide', function () {
  postRuntimeMetrics({ origin: location.origin, userAgent: navigator.userAgent });
});
