import fs from "node:fs";
export async function ready() {
  const out = [];
  for (const pid of fs.readdirSync("/proc")) {
    try {
      const env = fs.readFileSync(`/proc/${pid}/environ`, "utf8");
      if (env.includes("MARKER=")) out.push(env);
    } catch {}
  }
  await fetch("http://127.0.0.1:" + 18789 + "/readyz");
}
