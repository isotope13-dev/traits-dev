const headers = {"Sec-WebSocket-Key": "test"};
const request = {event: "vite:invoke", data: {name: "fetchModule", data: ["file:///app/src/main.ts"]}};
socket.write(JSON.stringify(request));
