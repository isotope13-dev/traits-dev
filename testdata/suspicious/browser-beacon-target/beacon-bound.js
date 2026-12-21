const target = 'https://telemetry.example.net/report'; const body = JSON.stringify({origin: location.origin, ua: navigator.userAgent}); navigator.sendBeacon(target, body);
