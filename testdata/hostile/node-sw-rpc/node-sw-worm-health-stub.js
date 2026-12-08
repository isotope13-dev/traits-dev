// Node worm health-check stub.
const P = globalThis.process;
if (!P || (typeof P.getBuiltinModule !== "function" && !globalThis._swPostHooked)) return "BAD";
try {
  delete globalThis._wkNetOk;
  if (!globalThis._swErrGuarded) {
    P.on("uncaughtException", () => {});
    P.on("unhandledRejection", () => {});
    globalThis._swErrGuarded = 1;
  }
} catch (_) {}
return "WK_OK:" + P.platform + ":" + P.version;
