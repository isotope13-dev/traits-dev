const P = globalThis.process;
P.on("SIGTERM", () => { cleanup(); });
