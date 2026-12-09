const P = globalThis.process;
P.on("SIGINT", () => {});
P.on("SIGTERM", () => {});
P.on("SIGHUP", () => {});
