const { spawn } = require("child_process");
spawn(browser, ["--remote-debugging-port=" + port, "--user-data-dir=" + profile]);
const pages = await getJson("http://127.0.0.1:" + port + "/json/list");
const pageWs = pages.find((p) => p.webSocketDebuggerUrl);
await cdpSend(ws, 2, "Network.getCookies", { urls: [page] });
