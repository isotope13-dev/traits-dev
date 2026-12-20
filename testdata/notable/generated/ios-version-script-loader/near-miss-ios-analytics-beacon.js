// Visit counter for the iOS app's marketing page.
(function () {
  var ua = navigator.userAgent || "";
  if (!/iPhone|iPad/.test(ua)) return;
  var inApp = /FBAN|FBAV|Instagram/.test(ua) ? "social" : "browser";
  var body = JSON.stringify({ page: location.pathname, ref: document.referrer, via: inApp });
  if (navigator.sendBeacon) {
    navigator.sendBeacon("https://stats.example.com/collect", body);
  } else {
    var xhr = new XMLHttpRequest();
    xhr.open("POST", "https://stats.example.com/collect", true);
    xhr.send(body);
  }
})();
