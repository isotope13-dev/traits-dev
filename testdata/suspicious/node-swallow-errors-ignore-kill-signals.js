const P = globalThis.process;
P.on("uncaughtException", () => {}); P.on("unhandledRejection", () => {});
P.on("SIGINT", () => {}); P.on("SIGTERM", () => {}); P.on("SIGHUP", () => {});
