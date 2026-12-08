// Positive fixture: Node worm loot stub returns staged credential loot
// from the shared implant state, then destroys the state.
const s = globalThis._lh;
if (!s) return "LH_NONE";
const el = Date.now() - s.startTs;
if (!s.done && !(el > 11000 && s.rawSecrets)) return JSON.stringify({ status: "RUNNING", elapsedMs: el });
const out = JSON.stringify({
  status: "DONE",
  n8nLoot: s.n8nLoot || [],
  lanHits: s.lanHits || [],
  rawSecrets: s.rawSecrets || ""
});
delete globalThis._lh;
return out;
