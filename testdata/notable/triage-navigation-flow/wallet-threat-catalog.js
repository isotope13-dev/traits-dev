/* PhishClean hijack rules (shared, no DOM, no network).
   Loaded before hijackGuard.js and contentScript.js, and by the unit tests.

   Two things a hacked but genuine website does to its visitors, as seen in
   the November 2026 Optimizely attack (178 organisations):

   1. Crypto address swapping: the injected code replaces wallet addresses
      in the page text, in form fields and in the clipboard with the
      attacker's own. walletKind / findAddresses / addressSwap.
   2. Loading its code from, or sending stolen data to, the attacker's own
      servers. attackHost: a short built-in list of those servers, plus the
      downloadable list (landing/feeds/attack-hosts-v1.json) so a new one
      can be added the same day.
*/
(function (root) {
  if (root.PhishCleanHijack) return;

  /* Whole-string address formats, most specific first. "sol" (any base58
     run of 32 to 44) comes last, and must mix upper and lower case so that
     plain words and hex hashes don't count. */
  const B58 = "1-9A-HJ-NP-Za-km-z";
  const B32 = "02-9ac-hj-np-z";
  const FORMATS = [
    ["evm", new RegExp("^0x[0-9a-fA-F]{40}$")],
    ["bch", new RegExp(`^(?:bitcoincash:)?[qp][${B32}]{41}$`)],
    ["btc", new RegExp(`^(?:bc1[${B32}]{11,71}|[13][${B58}]{25,34})$`)],
    ["ltc", new RegExp(`^(?:ltc1[${B32}]{11,71}|[LM][${B58}]{26,33})$`)],
    ["ton", new RegExp("^(?:EQ|UQ|kQ|0Q)[A-Za-z0-9_-]{46}$")],
    ["tron", new RegExp(`^T[${B58}]{33}$`)],
    ["doge", new RegExp(`^D[5-9A-HJ-NP-U][${B58}]{32}$`)],
    ["xrp", new RegExp(`^r[${B58}]{24,34}$`)],
    ["sol", new RegExp(`^[${B58}]{32,44}$`)]
  ];

  function walletKind(text) {
    const s = String(text == null ? "" : text).trim();
    if (s.length < 26 || s.length > 90) return null;
    for (const [kind, re] of FORMATS) {
      if (!re.test(s)) continue;
      if (kind === "sol" && !(/[a-z]/.test(s) && /[A-Z]/.test(s) && /\d/.test(s))) return null;
      if (kind === "xrp" && !/\d/.test(s)) return null;
      return kind;
    }
    return null;
  }

  /* Address-shaped runs inside longer text (page text, attributes). */
  const CANDIDATE_RE = /(?:bitcoincash:)?[A-Za-z0-9_-]{26,90}/g;
  function findAddresses(text, max = 50) {
    const out = [];
    const s = String(text || "");
    if (s.length < 26) return out;
    CANDIDATE_RE.lastIndex = 0;
    let m;
    while ((m = CANDIDATE_RE.exec(s)) && out.length < max) {
      /* Only whole runs: not the middle of a longer token or URL path. */
      const before = s[m.index - 1] || "";
      const after = s[m.index + m[0].length] || "";
      if (/[A-Za-z0-9_-]/.test(before) || /[A-Za-z0-9_-]/.test(after)) continue;
      if (walletKind(m[0])) out.push(m[0]);
    }
    return out;
  }

  /* The form two addresses are compared in: EVM and Bitcoin Cash addresses
     mean the same in any letter case (sites often rewrite an EVM address
     into its checksummed mixed case), so those are lowercased. */
  function normalize(a) {
    const s = String(a || "").trim();
    const kind = walletKind(s);
    return kind === "evm" || kind === "bch" ? s.toLowerCase().replace(/^bitcoincash:/, "") : s;
  }
  function sameAddress(a, b) { return normalize(a) === normalize(b); }

  /* FNV-1a: enough to tell two addresses apart without keeping the address. */
  function fingerprint(text) {
    let h = 0x811c9dc5;
    const s = String(text || "").trim();
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); }
    return (h >>> 0).toString(16);
  }

  /* What a person would compare by eye: the first 6 and last 4 characters. */
  function shortAddress(a) {
    const s = String(a || "").trim();
    return s.length > 14 ? `${s.slice(0, 6)}…${s.slice(-4)}` : s;
  }

  /* A record of what the user copied, kept on the device (hijackGuard.js). */
  function copyRecord(text, host, now = Date.now()) {
    const kind = walletKind(text);
    if (!kind) return null;
    const s = String(text).trim();
    return { k: kind, h: fingerprint(normalize(s)), head: s.slice(0, 6), tail: s.slice(-4), host: String(host || "").slice(0, 253), at: now };
  }

  const COPY_FRESH_MS = 10 * 60 * 1000;

  /* The user copied one address and is pasting another of the same kind.
     null, or {kind, lookalike}: "lookalike" when the two share their first
     and last characters, the trick used to fool a glance (address
     poisoning). */
  function addressSwap(record, pasted, now = Date.now()) {
    if (!record || now - record.at > COPY_FRESH_MS || now < record.at) return null;
    const kind = walletKind(pasted);
    if (!kind || kind !== record.k) return null;
    const s = String(pasted).trim();
    if (fingerprint(normalize(s)) === record.h) return null;
    const ci = kind === "evm" || kind === "bch";
    const eq = (a, b) => (ci ? a.toLowerCase() === b.toLowerCase() : a === b);
    const lookalike = eq(s.slice(0, 4), String(record.head).slice(0, 4)) && eq(s.slice(-4), String(record.tail));
    return { kind, lookalike };
  }

  /* ── attack servers ── */
  const GUIDE = "https://www.phishclean.com/blog/optimizely-supply-chain-attack";
  const OPTIMIZELY_NOTE = "used in the November 2026 attack that hid card-stealing and crypto-stealing code inside 178 well-known websites";
  const BUILT_IN = [
    { host: "1688360.cc", note: OPTIMIZELY_NOTE, guide: GUIDE },
    { host: "webshell.lol", note: OPTIMIZELY_NOTE, guide: GUIDE },
    { host: "5vobauua3ojpklx.icu", note: OPTIMIZELY_NOTE, guide: GUIDE },
    { host: "eil786npto9u5bq.icu", note: OPTIMIZELY_NOTE, guide: GUIDE },
    { host: "l7bcsnwc7nzr3uo.icu", note: OPTIMIZELY_NOTE, guide: GUIDE }
  ];
  let feed = [];

  /* Wallet addresses researchers have published as an attacker's. A swap
     to one of these is certain, not a guess, so it is reported everywhere,
     including on the largest sites. */
  const BUILT_IN_ADDRESSES = [
    "19g9rZcPeiz8rUvyWpTRyXXhPnjsWrc3kW",
    "ltc1q3wp7g6ds0ggg6fl6kncpa4sepn0q3qfacgred5",
    "THvs6p56XkUiMkJeSc51cAP64u2RsTYqxa",
    "0xC4026b06D82b0F0B363eda0642D61CfbDc17884e"
  ];
  let feedAddresses = [];
  function setAttackerAddresses(list) {
    feedAddresses = (Array.isArray(list) ? list : []).filter((a) => typeof a === "string" && walletKind(a)).slice(0, 5000);
  }
  function isAttackerAddress(a) {
    return BUILT_IN_ADDRESSES.some((b) => sameAddress(a, b)) || feedAddresses.some((b) => sameAddress(a, b));
  }

  const HOST_RE = /^(?=.{4,100}$)[a-z0-9-]+(\.[a-z0-9-]+){1,4}$/;
  /* The downloaded list, checked the same way the service worker checks it:
     plain hostnames, our own guide pages only, short notes. */
  function cleanAttackHosts(data) {
    if (data?.v !== 1 || !Array.isArray(data.hosts)) return [];
    return data.hosts.filter((e) => e && typeof e.host === "string" && HOST_RE.test(e.host))
      .slice(0, 2000)
      .map((e) => ({
        host: e.host,
        note: typeof e.note === "string" ? e.note.slice(0, 300) : "",
        guide: typeof e.guide === "string" && /^https:\/\/www\.phishclean\.com\/[a-z0-9/_-]*$/.test(e.guide) ? e.guide : ""
      }));
  }
  function setAttackHosts(list) { feed = Array.isArray(list) ? list : []; }

  /* The list entry for this hostname (or a parent domain of it), or null. */
  function attackHost(hostname) {
    const h = String(hostname || "").toLowerCase().replace(/\.$/, "");
    if (!h) return null;
    for (const list of [BUILT_IN, feed]) {
      for (const e of list) if (h === e.host || h.endsWith("." + e.host)) return e;
    }
    return null;
  }

  root.PhishCleanHijack = {
    walletKind, findAddresses, fingerprint, normalize, sameAddress, shortAddress, copyRecord, addressSwap, COPY_FRESH_MS,
    attackHost, setAttackHosts, cleanAttackHosts, BUILT_IN_ATTACK_HOSTS: BUILT_IN,
    isAttackerAddress, setAttackerAddresses, BUILT_IN_ATTACKER_ADDRESSES: BUILT_IN_ADDRESSES
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
