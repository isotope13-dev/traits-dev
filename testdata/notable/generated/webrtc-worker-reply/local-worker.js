const peer = new RTCPeerConnection();
peer.createDataChannel("control");
const source = "postMessage('ready')";
const worker = new Worker(URL.createObjectURL(new Blob([source], {type: "text/javascript"})));
worker.onmessage = event => console.log(event.data);
