(function(){// Synchronous SHA-256 (FIPS 180-4), pure JS, no dependencies.
// Needed because deterministic location derivation must run synchronously in
// pages, service workers, the single-file loader, and Node build tooling,
// where crypto.subtle (async) is awkward. Verified against node:crypto in tests.

const K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

const rotr = (x, n) => (x >>> n) | (x << (32 - n));

function sha256Bytes(input) {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : input;
  const bitLen = bytes.length * 8;
  const paddedLen = (((bytes.length + 9 + 63) >> 6) << 6);
  const msg = new Uint8Array(paddedLen);
  msg.set(bytes);
  msg[bytes.length] = 0x80;
  const view = new DataView(msg.buffer);
  view.setUint32(paddedLen - 4, bitLen >>> 0);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000));

  let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
  let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
  const w = new Uint32Array(64);

  for (let block = 0; block < paddedLen; block += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(block + i * 4);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[i] + w[i]) | 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0;
      d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0;
    h4 = (h4 + e) | 0; h5 = (h5 + f) | 0; h6 = (h6 + g) | 0; h7 = (h7 + h) | 0;
  }

  const out = new Uint8Array(32);
  const ov = new DataView(out.buffer);
  [h0, h1, h2, h3, h4, h5, h6, h7].forEach((v, i) => ov.setUint32(i * 4, v >>> 0));
  return out;
}

function sha256Hex(input) {
  return [...sha256Bytes(input)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// Deterministic weekly carrier locations.
//
// The algorithm is public (Kerckhoffs): anyone can read this file. The seed
// is the one secret. Given the seed, any copy of Phantom — however old — can
// compute where this week's carrier lives, and where every past week's
// carrier lived, without contacting any central server. Without the seed,
// the locations look random and cannot be predicted or pre-blocked.
//
// Two deterministic slots per week (slot 0 and slot 1) so a single takedown
// does not break the update chain. The fully randomized "main host" location
// is NOT derived here; it is chosen by the operator and shipped in config.



// Monday 2024-01-01T00:00:00Z. Week index counts whole weeks since then.
const EPOCH_MS = Date.UTC(2024, 0, 1);
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

function weekIndex(date = new Date()) {
  return Math.floor((date.getTime() - EPOCH_MS) / WEEK_MS);
}

function weekStart(index) {
  return new Date(EPOCH_MS + index * WEEK_MS);
}

// Innocuous-looking name fragments. Carrier package names are assembled from
// these so they blend into the npm registry instead of announcing themselves.
const HEADS = [
  "velvet", "quiet", "amber", "cobalt", "harbor", "lunar", "mellow", "north",
  "onyx", "paper", "rapid", "silent", "tundra", "urban", "violet", "willow",
  "zephyr", "atlas", "birch", "cinder", "delta", "ember", "fable", "garnet",
  "hollow", "indigo", "juniper", "kindle", "lagoon", "marble", "nectar", "opal",
];
const TAILS = [
  "kit", "box", "lab", "hub", "deck", "port", "yard", "loop", "stack", "works",
  "forge", "grid", "lane", "mesh", "node", "path", "root", "shell", "tide", "vault",
  "wave", "yard", "zone", "arc", "bay", "core", "dock", "edge", "flux", "gate",
];
const SCOPES = [
  "northlab", "quietworks", "velvetdev", "harborhq", "lunarstack", "amberkit",
  "cobaltdev", "paperplane", "silentgrid", "tundralab", "urbanforge", "violetdev",
  "willowhq", "zephyrkit", "atlasdev", "birchworks",
];

class ByteStream {
  constructor(seedString) {
    this.material = seedString;
    this.counter = 0;
    this.buf = new Uint8Array(0);
    this.pos = 0;
  }
  nextByte() {
    if (this.pos >= this.buf.length) {
      this.buf = sha256Bytes(`${this.material}#${this.counter++}`);
      this.pos = 0;
    }
    return this.buf[this.pos++];
  }
  // Uniform integer in [0, n) via rejection sampling.
  int(n) {
    const limit = 256 - (256 % n);
    let b;
    do { b = this.nextByte(); } while (b >= limit);
    return b % n;
  }
  pick(arr) { return arr[this.int(arr.length)]; }
  hex(len) {
    let s = "";
    while (s.length < len) s += this.nextByte().toString(16).padStart(2, "0");
    return s.slice(0, len);
  }
  alnum(len) {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    let s = "";
    for (let i = 0; i < len; i++) s += chars[this.int(chars.length)];
    return s;
  }
}

/**
 * Derive the deterministic carrier location for a week + slot.
 * Returns everything needed to fetch or publish that week's carrier.
 */
function deterministicLocation(seed, week, slot = 0) {
  if (!seed || typeof seed !== "string") throw new Error("seed required");
  const rng = new ByteStream(`phantom-loc-v1|${seed}|${week}|${slot}`);
  const scoped = rng.int(2) === 0;
  const name = `${rng.pick(HEADS)}-${rng.pick(TAILS)}-${rng.alnum(4)}`;
  const pkg = scoped ? `@${rng.pick(SCOPES)}/${name}` : name;
  const version = `${1 + rng.int(9)}.${rng.int(20)}.${rng.int(50)}`;
  const dir = rng.alnum(6);
  const entry = `${rng.alnum(8)}.svg`;
  const manifest = `${rng.alnum(8)}.json`;
  return { week, slot, package: pkg, version, dir, entry, manifest };
}

/** jsDelivr mirrors that serve identical paths. */
const MIRRORS = [
  "https://cdn.jsdelivr.net",
  "https://quantil.jsdelivr.net",
  "https://gcore.jsdelivr.net",
  "https://fastly.jsdelivr.net",
];

/**
 * Build a carrier URL. Channel is a config value, never hardcoded:
 *  - "npm":  <mirror>/npm/<package>@<version>/<path>   (primary; no username in URL)
 *  - "gh":   <mirror>/gh/<owner>/<repo>@<version>/<path> (fallback only)
 *  - "raw":  <base>/<path> for self-hosted carriers
 */
function carrierUrl(location, { channel = "npm", mirror = MIRRORS[0], ghOwner = null, rawBase = null, file = null } = {}) {
  const path = file ?? `${location.dir}/${location.entry}`;
  if (channel === "npm") return `${mirror}/npm/${location.package}@${location.version}/${path}`;
  if (channel === "gh") {
    if (!ghOwner) throw new Error("gh channel requires ghOwner");
    const repo = location.package.replace(/^@[^/]+\//, "");
    return `${mirror}/gh/${ghOwner}/${repo}@${location.version}/${path}`;
  }
  if (channel === "raw") {
    if (!rawBase) throw new Error("raw channel requires rawBase");
    return `${rawBase.replace(/\/$/, "")}/${path}`;
  }
  throw new Error(`unknown channel: ${channel}`);
}

function manifestUrl(location, opts = {}) {
  return carrierUrl(location, { ...opts, file: `${location.dir}/${location.manifest}` });
}

/**
 * Candidate locations an old copy should try, newest first: this week and
 * next week (clock skew / early publish), then every past week back to
 * `weeksBack`, both slots. The update loop tries ALL of these.
 */
function candidateLocations(seed, date = new Date(), weeksBack = 52) {
  const now = weekIndex(date);
  const out = [];
  for (let w = now + 1; w >= now - weeksBack; w--) {
    for (const slot of [0, 1]) out.push(deterministicLocation(seed, w, slot));
  }
  return out;
}

window.__phantomLocations={weekIndex,weekStart,deterministicLocation,carrierUrl,manifestUrl,candidateLocations,MIRRORS};})();