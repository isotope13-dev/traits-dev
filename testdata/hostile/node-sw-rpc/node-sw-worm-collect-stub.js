// Node worm collect stub: reports recruits and pwn count, then destroys state.
if (globalThis._sw) {
  const s = globalThis._sw;
  const out = JSON.stringify({ status: "COLLECTED_AND_DESTROYED", done: s.done, total: s.total, liveVite: s.liveVite, pwnedCount: s.pwnedCount, hits: s.hits || [], newRecruits: s.newRecruits || [] });
  s.destroy("burn_after_reading");
  return out;
}
return JSON.stringify({ status: "ALREADY_DESTROYED", hits: [], newRecruits: [] });
