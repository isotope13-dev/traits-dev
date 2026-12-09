// Node worm scanner: publishes scan state and replies on completion.
globalThis._cveSw = { done: 0, total: 1, hits: [], newRecruits: [] };
return "CVE_IMPLANTED_OK:" + globalThis._cveSw.total;
