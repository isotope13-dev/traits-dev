navigator.sendBeacon('https://telemetry.example.net/report', JSON.stringify({origin: location.origin, ua: navigator.userAgent}));
