// Ordinary page glue: visit flag, domain check, delayed refresh.
if (document.cookie.indexOf('visited=true') == -1) {
  document.cookie = 'visited=true;expires=' + new Date(Date.now() + 86400000).toUTCString();
}
var host = window._ate && window._ate.dl ? window._ate.dl.hostname : "";
function refresh() { setTimeout(refresh, 500); }
refresh();
console.log(host);
