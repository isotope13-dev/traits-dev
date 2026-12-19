(function () {
  if (/^ru\b/.test(navigator.language) && location.host.match(/\.(ru|su|xn--p1ai)$/)) {
    document.body.style.pointerEvents = "none";
  }
})();
