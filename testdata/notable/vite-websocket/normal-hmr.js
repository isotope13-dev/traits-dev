const h = {"Sec-WebSocket-Version": "13"};
const msg = {type: "custom", event: "vite:invoke", data: {name: "fetchModule", data: ["/src/main.ts"]}};
sock.write(JSON.stringify(msg));
