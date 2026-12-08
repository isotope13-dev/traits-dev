// Node worm scan stub: reports scan progress and pwn count.
if (!globalThis._sw) return JSON.stringify({ status: "NOT_RUNNING" });
const s = globalThis._sw;
return JSON.stringify({ done: s.done, total: s.total, liveVite: s.liveVite, pwnedCount: s.pwnedCount, aborted: s.aborted });
