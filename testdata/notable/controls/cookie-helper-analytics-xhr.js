function readCookie(name) {
  var prefix = name + "=";
  var parts = document.cookie.split(";");
  for (var i = 0; i < parts.length; i++) {
    var item = parts[i].replace(/^\s+/, "");
    if (item.indexOf(prefix) === 0) return item.substring(prefix.length);
  }
  return null;
}
function trackEvent(name, value) {
  var xhr = new XMLHttpRequest();
  xhr.open("POST", "https://telemetry.vendorwidgets.io/collect", true);
  xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
  xhr.send("event=" + encodeURIComponent(name) + "&value=" + encodeURIComponent(value));
  xhr.onreadystatechange = function () {};
}
