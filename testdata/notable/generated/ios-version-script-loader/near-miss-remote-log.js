// Forwards console messages from a test device to the development server.
function remoteLog(msg) {
  fetch('/log?text=' + encodeURIComponent(String(msg)), { mode: 'no-cors' }).catch(function () {});
}
const worker = new Worker('render.js');
worker.onmessage = (e) => remoteLog(e.data.type);
worker.postMessage({ type: 'init', width: 640, height: 480 });
