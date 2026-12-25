// game analytics: poll for the canvas size and send a JSON heartbeat
var t = setInterval(function () {
  var w = window.innerWidth, h = window.innerHeight;
  if (w && h) { clearInterval(t); }
}, 500);
var heartbeat = setInterval(function () {
  fetch('https://metrics.example-game.net/beat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fps: 60, t: Date.now() })
  });
}, 10000);
