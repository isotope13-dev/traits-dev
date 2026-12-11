// Plain WebSocket client for a status feed; reads the instance metadata host name only in a log string.
const WebSocket = require("ws");
const ws = new WebSocket("wss://feed.example.com/socket", { headers: { "Sec-WebSocket-Version": "13" } });
ws.on("open", () => console.log("connected; metadata help: see docs for 169.254.169.254 setup"));
