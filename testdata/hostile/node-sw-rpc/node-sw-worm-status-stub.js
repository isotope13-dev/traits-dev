// Node worm status stub: reports scan progress and recruits.
if (globalThis._cveSw) {
  const s = globalThis._cveSw;
  const out = JSON.stringify({ done: s.done, total: s.total, hits: s.hits || [], newRecruits: s.newRecruits || [] });
  s.destroy();
  return out;
}
return JSON.stringify({ done: 0, total: 0, hits: [], newRecruits: [] });
