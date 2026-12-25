if (window.matchMedia("(max-width: 500px)").matches) {
  window.setTimeout(function () {
    window.location.replace("https://m.example.net/landing");
  }, 100);
}
