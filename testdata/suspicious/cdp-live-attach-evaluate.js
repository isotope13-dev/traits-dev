// Positive control: attaches to an already-running Chromium through its
// DevToolsActivePort and evaluates script in that session, without
// launching a browser of its own. cdp-live-session-script-injection must
// report suspicious here.
import { readFileSync } from "node:fs";

const port = readFileSync("/tmp/profile/DevToolsActivePort", "utf8").split("\n")[0];
const { webSocketDebuggerUrl } = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
const ws = new WebSocket(webSocketDebuggerUrl);
ws.onopen = () => ws.send(JSON.stringify({ id: 1, method: "Runtime.evaluate", params: { expression: "document.cookie" } }));
