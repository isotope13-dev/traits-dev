// Synthetic fixture: an analytics snippet sending a page-hide beacon to a
// neutral collector. No design-system telemetry host is referenced.
window.addEventListener('pagehide', function () {
  navigator.sendBeacon('https://analytics.example.invalid/collect', new Blob(['visit']));
});
