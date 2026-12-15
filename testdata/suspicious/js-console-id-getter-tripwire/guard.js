(function () {
  var opened = false;
  var probe = document.createElement("div");
  Object.defineProperty(probe, "id", { get: function () { opened = true; } });
  setInterval(function () {
    opened = false;
    console.log(probe);
    if (opened) { location.href = "about:blank"; }
  }, 1000);
})();
