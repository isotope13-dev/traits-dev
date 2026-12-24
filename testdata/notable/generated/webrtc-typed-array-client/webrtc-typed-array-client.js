// RPC client over a WebRTC data channel; eval only maps type names to keys.
const mapping = { Uint8Array: "uint8", Float64Array: "float64" };
const pc = new RTCPeerConnection();
const channel = pc.createDataChannel("rpc");
channel.onmessage = (event) => {
  handleMessage(event.data);
};
const kinds = [];
for (const name of Object.keys(mapping)) {
  kinds.push(eval(name));
}
