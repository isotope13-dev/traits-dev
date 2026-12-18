// src/code-mode/sandbox-host.ts
import { createRequire } from "module";
var send = (msg) => {
  if (process.connected) process.send?.(msg);
};
var require2 = createRequire(import.meta.url);
function isolatedVmVersion() {
  try {
    return require2("isolated-vm/package.json").version ?? null;
  } catch {
    return null;
  }
}
var isolateCtor = null;
function loadIsolate() {
  isolateCtor ??= (async () => {
    const name = "isolated-vm";
    const mod = await import(name);
    const Isolate = mod.default?.Isolate ?? mod.Isolate;
    if (typeof Isolate !== "function") throw new Error("isolated-vm loaded but exposes no Isolate constructor");
    return Isolate;
  })();
  return isolateCtor;
}
var pending = /* @__PURE__ */ new Map();
var nextCallId = 0;
function runTestHook(hook, runId) {
  if (process.env.AUTOPILOT_CODE_MODE_TEST_HOOKS !== "1") return false;
  switch (hook) {
    case "segv":
      process.kill(process.pid, "SIGSEGV");
      return true;
    case "abort":
      process.abort();
      return true;
    case "sigkill":
      process.kill(process.pid, "SIGKILL");
      return true;
    case "exit1":
      process.exit(1);
      return true;
    case "env":
      send({ type: "log", runId, line: JSON.stringify({ pid: process.pid, env: Object.keys(process.env).sort() }) });
      send({ type: "done", runId });
      return true;
    default:
      return false;
  }
}
async function run(msg) {
  const { runId } = msg;
  if (msg.testHook && runTestHook(msg.testHook, runId)) return;
  let isolate = null;
  const calls = /* @__PURE__ */ new Map();
  pending.set(runId, calls);
  try {
    const Isolate = await loadIsolate();
    isolate = new Isolate({ memoryLimit: msg.memoryLimitMB });
    const context = await isolate.createContext();
    const jail = context.global;
    await jail.set("global", jail.derefInto());
    await context.evalClosure(
      `globalThis._log = function(...args) {
        $0.applySync(undefined, [args.map(String).join(" ")], { arguments: { copy: true } });
      };`,
      [(line) => send({ type: "log", runId, line })],
      { arguments: { reference: true } }
    );
    await context.eval(`var console = { log: function(...args) { _log(args.map(String).join(" ")); } };`);
    for (const name of msg.toolNames) {
      const host = (argsJson) => new Promise((resolve, reject) => {
        const callId = ++nextCallId;
        calls.set(callId, { resolve, reject });
        send({ type: "tool", runId, callId, name, argsJson });
      });
      await context.evalClosure(
        `globalThis[${JSON.stringify(`_api_${name}`)}] = function(argsJson) {
          return $0.applySyncPromise(undefined, [argsJson], { arguments: { copy: true } });
        };`,
        [host],
        { arguments: { reference: true } }
      );
    }
    const apiMethods = msg.toolNames.map((n) => `  ${JSON.stringify(n)}: function(input) { return globalThis[${JSON.stringify(`_api_${n}`)}](JSON.stringify(input ?? {})); }`).join(",\n");
    await context.eval(`var api = {
${apiMethods}
};`);
    const wrapped = `(async function() {
${msg.code}
})();`;
    const script = await isolate.compileScript(wrapped);
    await script.run(context, { timeout: msg.timeoutMs, release: true });
    await new Promise((r) => setTimeout(r, 10));
    send({ type: "done", runId });
  } catch (err) {
    send({ type: "done", runId, error: err instanceof Error ? err.message : String(err) });
  } finally {
    pending.delete(runId);
    for (const call of calls.values()) call.reject(new Error("run finished"));
    try {
      isolate?.dispose();
    } catch {
    }
  }
}
process.on("message", (raw) => {
  const msg = raw;
  if (msg.type === "run") {
    void run(msg);
  } else if (msg.type === "toolResult") {
    const call = pending.get(msg.runId)?.get(msg.callId);
    if (!call) return;
    pending.get(msg.runId)?.delete(msg.callId);
    if (msg.error !== void 0) call.reject(new Error(msg.error));
    else call.resolve(msg.content ?? "");
  }
});
process.on("disconnect", () => process.exit(0));
process.on("SIGINT", () => {
});
send({ type: "ready", pid: process.pid, node: process.version, isolatedVm: isolatedVmVersion() });
//# sourceMappingURL=sandbox-host.js.map