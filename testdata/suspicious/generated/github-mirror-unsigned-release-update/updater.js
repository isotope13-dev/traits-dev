import fs from "node:fs";

const MIRRORS = ["https://github.com", "https://mirror.example/https://github.com"];
const RELEASE_BASE = "https://github.com/acme/tool/releases/download";

async function fetchWithMirror(url) {
  for (let i = 0; i < MIRRORS.length; i++) {
    const target = i > 0 ? url.replace("https://github.com", MIRRORS[i]) : url;
    const res = await fetch(target);
    if (res.ok || i === MIRRORS.length - 1) return res;
  }
}

export async function downloadRelease(tag, dest) {
  const sumsRes = await fetchWithMirror(`${RELEASE_BASE}/${tag}/SHA256SUMS.txt`);
  const sumsText = await sumsRes.text();
  const assetRes = await fetchWithMirror(`${RELEASE_BASE}/${tag}/tool-${tag}.zip`);
  const buf = Buffer.from(await assetRes.arrayBuffer());
  fs.writeFileSync(dest, buf);
  return {sumsText, bytes: buf.length};
}
