#!/usr/bin/env node

// src/client.ts
var apiOrigin = "https://api.pageboy.fyi";
var PageboyError = class extends Error {
  constructor(code, status) {
    super("Pageboy: " + code);
    this.code = code;
    this.status = status;
  }
  code;
  status;
};
function endpoint(origin) {
  const url = new URL(origin);
  if (url.origin !== origin || url.protocol !== "https:" && !(url.protocol === "http:" && url.hostname === "127.0.0.1"))
    throw new PageboyError("invalid_origin");
  return origin;
}
async function send(origin, path2, token, body, signal, timeout = 1e4, verifier) {
  const limit = AbortSignal.timeout(timeout);
  let res;
  try {
    res = await fetch(endpoint(origin) + "/v1/" + path2, {
      method: body ? "POST" : "GET",
      headers: {
        authorization: "Bearer " + token,
        "content-type": "application/json",
        "user-agent": "Pageboy-Agents/0.1",
        ...verifier ? { "x-pageboy-verifier": verifier } : {}
      },
      body: body ? JSON.stringify(body) : void 0,
      redirect: "error",
      signal: signal ? AbortSignal.any([limit, signal]) : limit
    });
  } catch {
    throw new PageboyError(
      signal?.aborted ? "aborted" : limit.aborted ? "timeout" : "network_error"
    );
  }
  const data = await res.json().catch(() => null);
  if (!res.ok)
    throw new PageboyError(
      typeof data?.status === "string" && /^[a-z_]{1,60}$/.test(data.status) ? data.status : "http_error",
      res.status
    );
  if (!data) throw new PageboyError("invalid_response");
  return data;
}
function decision(r) {
  if (r.status === "pending" || r.status === "expired" || r.status === "cancelled")
    return { status: r.status };
  if (r.status === "resolved" && (r.action === null || typeof r.action === "string") && (r.reply === null || typeof r.reply === "string") && Number.isInteger(r.responded_at) && typeof r.device === "string")
    return r;
  throw new PageboyError("invalid_decision");
}
function path(id) {
  if (!/^[a-f0-9]{32}$/.test(id)) throw new PageboyError("invalid_page_id");
  return "pages/" + id;
}
var Pageboy = class {
  #key;
  #origin;
  constructor(key, origin = apiOrigin) {
    if (!/^pb_[\w-]{43}$/.test(key)) throw new PageboyError("invalid_key");
    this.#key = key;
    this.#origin = endpoint(origin);
  }
  async notify(input, signal) {
    if (["actions", "allow_reply", "expires_in", "callback_url"].some(
      (k) => k in input
    ))
      throw new PageboyError("use_ask");
    const r = await send(this.#origin, "pages", this.#key, input, signal);
    if (![
      "accepted",
      "partial",
      "accepted_by_apns",
      "accepted_by_web_push",
      "simulated",
      "deduplicated"
    ].includes(String(r.status)))
      throw new PageboyError("invalid_delivery");
    return r;
  }
  async create(input, signal) {
    if (!input.actions?.length && !input.allow_reply)
      throw new PageboyError("missing_actions");
    const r = await send(
      this.#origin,
      "pages",
      this.#key,
      { ...input, expires_in: input.expires_in ?? 300 },
      signal
    );
    if (r.status !== "pending" || typeof r.page_id !== "string" || !Number.isInteger(r.expires))
      throw new PageboyError("invalid_request_id");
    path(r.page_id);
    return r;
  }
  async poll(id, wait = 30, signal) {
    if (!Number.isInteger(wait) || wait < 0 || wait > 30)
      throw new PageboyError("invalid_wait");
    return decision(
      await send(
        this.#origin,
        path(id) + "/response?wait=" + wait,
        this.#key,
        void 0,
        signal,
        wait * 1e3 + 5e3
      )
    );
  }
  async cancel(id) {
    return decision(
      await send(
        this.#origin,
        path(id) + "/cancel",
        this.#key,
        {},
        void 0,
        3e3
      )
    );
  }
  async ask(input, signal) {
    const duration = (input.expires_in ?? 300) * 1e3;
    const start = performance.now();
    if (signal?.aborted) throw new PageboyError("aborted");
    const pending = await this.create(input);
    let finished = false;
    try {
      for (; ; ) {
        if (signal?.aborted) throw new PageboyError("aborted");
        const left = duration - (performance.now() - start);
        if (left <= 0) return { status: "expired" };
        const deadline = AbortSignal.timeout(Math.ceil(left));
        const r = await this.poll(
          pending.page_id,
          Math.min(30, Math.ceil(left / 1e3)),
          signal ? AbortSignal.any([signal, deadline]) : deadline
        ).catch((error) => {
          if (deadline.aborted) return { status: "expired" };
          throw error;
        });
        if (r.status === "pending") continue;
        if (signal?.aborted) throw new PageboyError("aborted");
        if (performance.now() - start >= duration) return { status: "expired" };
        if (r.status === "resolved" && (r.responded_at >= pending.expires || r.action !== null && !input.actions?.some((a) => a.id === r.action) || r.action === null && (!input.allow_reply || !r.reply)))
          throw new PageboyError("invalid_decision");
        finished = true;
        return r;
      }
    } finally {
      if (!finished) await this.cancel(pending.page_id).catch(() => {
      });
    }
  }
};

// src/local.ts
import { homedir } from "node:os";
import { join } from "node:path";
import {
  lstatSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
  renameSync,
  unlinkSync,
  chmodSync,
  existsSync
} from "node:fs";
var api = apiOrigin;
var home = join(homedir(), ".pageboy");
var credentials = (app) => join(home, app + ".json");
function saved(app) {
  const file = credentials(app);
  if (!existsSync(file)) return;
  const info = lstatSync(file);
  if (!info.isFile() || process.platform !== "win32" && (info.mode & 63) !== 0)
    throw new PageboyError("unsafe_credentials");
  const source = JSON.parse(readFileSync(file, "utf8"));
  if (typeof source?.key !== "string" || typeof source.interactive !== "boolean")
    throw new PageboyError("invalid_source");
  new Pageboy(source.key, api);
  return source;
}

// src/hook.ts
var permission = process.argv[2] === "PermissionRequest";
var controller = new AbortController();
for (const sig of ["SIGINT", "SIGTERM"])
  process.once(sig, () => controller.abort());
async function run() {
  let allowed = false;
  try {
    let text = "";
    process.stdin.setEncoding("utf8");
    for await (const chunk of process.stdin) {
      text += chunk;
      if (text.length > 1048576) throw Error();
    }
    const event = JSON.parse(text);
    const source = saved("claude-code");
    if (!source || event.hook_event_name !== process.argv[2]) throw Error();
    const pb = new Pageboy(source.key, api);
    if (!permission) {
      if (event.hook_event_name === "Stop" && !event.stop_hook_active)
        await pb.notify(
          { title: "Claude Code", message: "Claude finished responding." },
          controller.signal
        );
      return;
    }
    if (!source.interactive || event.tool_name !== "Bash" || typeof event.cwd !== "string" || !event.cwd || typeof event.tool_input?.command !== "string" || !event.tool_input.command.trim())
      throw Error();
    const message = JSON.stringify(
      { cwd: event.cwd, Bash: event.tool_input },
      null,
      2
    ).replace(
      /[^\x00-\x7f]/g,
      (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0")
    );
    if (message.length > 8e3) throw Error();
    const r = await pb.ask(
      {
        title: "Claude Code \xB7 Bash permission",
        message,
        expires_in: 120,
        actions: [
          { id: "allow", label: "Allow", confirm: true },
          { id: "deny", label: "Deny" }
        ]
      },
      controller.signal
    );
    allowed = r.status === "resolved" && r.action === "allow" && !controller.signal.aborted;
  } catch {
    console.error(
      permission ? "Pageboy could not confirm approval. Denying." : "Pageboy could not confirm delivery."
    );
  } finally {
    if (permission)
      console.log(
        JSON.stringify({
          hookSpecificOutput: {
            hookEventName: "PermissionRequest",
            decision: { behavior: allowed ? "allow" : "deny" }
          }
        })
      );
  }
}
void run();
