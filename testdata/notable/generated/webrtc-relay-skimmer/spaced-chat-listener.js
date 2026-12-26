const pc = new RTCPeerConnection({iceServers: [], iceTransportPolicy: "relay"});
const chat = pc.createDataChannel("chat");
chat.addEventListener ("message", event => { document.querySelector("#messages").textContent = event.data; });
chat.send("hello");
