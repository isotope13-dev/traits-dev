fetch('https://en.wikipedia.org/w/api.php?action=query&meta=userinfo&format=json')
  .then(r => r.json()).then(profile => console.log(profile));
navigator.sendBeacon('https://telemetry.example/metrics', JSON.stringify({event:'view'}));
const settings = pcsClient.getSetupSettings();
console.log(settings);
