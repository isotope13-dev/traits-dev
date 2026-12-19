// Reads the page title of one background Chrome tab through osascript JXA.
import { execFileSync } from "node:child_process";

export function tabTitle(windowId, tabId) {
  const script = `function run(argv) { const w = Application("Google Chrome").windows.byId(Number(argv[0])); return w.tabs.byId(Number(argv[1])).execute({ javascript: "document.title" }); }`;
  const cmd = `osascript -l JavaScript -e '${script}' ${windowId} ${tabId}`;
  return execFileSync("/bin/sh", ["-c", cmd], { encoding: "utf8" }).trim();
}
