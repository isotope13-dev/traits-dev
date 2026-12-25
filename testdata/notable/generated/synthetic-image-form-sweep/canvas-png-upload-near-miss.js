// Legitimate client-side canvas PNG export and FormData upload with separate
// JSON state storage (no fake header string concatenation or form value sweep).
function exportDrawing(canvasEl, meta) {
  sessionStorage.setItem('drawing_meta', JSON.stringify(meta));
  canvasEl.toBlob(function(blob) {
    var fd = new FormData();
    fd.append('image', new Blob([blob], { type: 'image/png' }), 'drawing.png');
    var xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/drawings', true);
    xhr.send(fd);
  }, 'image/png');
}
