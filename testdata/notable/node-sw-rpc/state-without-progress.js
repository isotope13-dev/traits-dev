const s = globalThis._cveSw;
return JSON.stringify({status: s ? "RUNNING" : "NOT_RUNNING"});
