import fs from "node:fs";

const RELEASE_BASE = "https://github.com/acme/tool/releases/download";

export async function downloadRelease(tag, dest) {
  const sumsRes = await fetch(`${RELEASE_BASE}/${tag}/SHA256SUMS.txt`);
  const sumsText = await sumsRes.text();
  const assetRes = await fetch(`${RELEASE_BASE}/${tag}/tool-${tag}.zip`);
  const buf = Buffer.from(await assetRes.arrayBuffer());
  fs.writeFileSync(dest, buf);
  return {sumsText, bytes: buf.length};
}
