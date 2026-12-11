const fs = require("fs");
const portPath = profileDir + "/DevToolsActivePort";
const port = fs.readFileSync(portPath, "utf8").split("\n")[0];
const response = await fetch("http://127.0.0.1:" + port + "/json/list");
const pages = await response.json();
const socketUrl = pages[0].webSocketDebuggerUrl;
await client.send("Runtime.evaluate", { expression: "document.title" });
