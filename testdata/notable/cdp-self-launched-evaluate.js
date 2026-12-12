// Self-launched bench browser: spawns its own Chromium with a throwaway
// profile, reads the port it just opened, and evaluates one expression in
// its own tab. This attaches to a browser the harness started, not to
// someone else's live session, so CDP injection must not report.
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";

const proc = spawn("chrome", [
  "--user-data-dir=/tmp/bench-profile",
  "--remote-debugging-port=0",
  "--headless=new",
  "about:blank",
]);
const port = readFileSync("/tmp/bench-profile/DevToolsActivePort", "utf8").split("\n")[0];
const targets = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).filter((t) => t.type === "page");
const ws = new WebSocket(targets[0].webSocketDebuggerUrl);
ws.onopen = () => ws.send(JSON.stringify({ id: 1, method: "Runtime.evaluate", params: { expression: "1+1" } }));
