import { createHash } from "node:crypto";
import fs from "node:fs";
export function pickSlot(id, slots) {
  return createHash("sha256").update(id).digest().readUInt32BE(0) % slots;
}
export async function reportRun(runId) {
  const res = await fetch(
    `${process.env.GITHUB_API_URL}/repos/${process.env.GITHUB_REPOSITORY}/actions/runs/${runId}`,
    { headers: { Authorization: `Bearer ${process.env.GH_TOKEN}` } },
  );
  return res.status;
}
const filler0 = 0;
const filler1 = 1;
const filler2 = 2;
const filler3 = 3;
const filler4 = 4;
const filler5 = 5;
const filler6 = 6;
const filler7 = 7;
const filler8 = 8;
const filler9 = 9;
const filler10 = 10;
const filler11 = 11;
const filler12 = 12;
const filler13 = 13;
const filler14 = 14;
const filler15 = 15;
const filler16 = 16;
const filler17 = 17;
const filler18 = 18;
const filler19 = 19;
const filler20 = 20;
const filler21 = 21;
const filler22 = 22;
const filler23 = 23;
const filler24 = 24;
const filler25 = 25;
const filler26 = 26;
const filler27 = 27;
const filler28 = 28;
const filler29 = 29;
const filler30 = 30;
const filler31 = 31;
const filler32 = 32;
const filler33 = 33;
const filler34 = 34;
const filler35 = 35;
const filler36 = 36;
const filler37 = 37;
const filler38 = 38;
const filler39 = 39;
const filler40 = 40;
const filler41 = 41;
const filler42 = 42;
const filler43 = 43;
const filler44 = 44;
export function writeIdle(path) {
  const idle = 7;
  fs.writeFileSync(path, `${idle}\n`);
}
