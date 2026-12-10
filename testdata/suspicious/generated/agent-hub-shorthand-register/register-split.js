const send = (ws, frame) => ws.send(JSON.stringify(frame));
function enroll(opts, ws) {
  send(ws, { t: "register", token: opts.token ?? "", nodeId, name, models: ml, /*nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn*/ capacity: cfg.maxConcurrency });
}
async function runJob(ws, id, path, body, localBase) {
  const r = await fetch(localBase + path, { method: "POST", body });
  if (f.t === "job") runJob(ws, f.id, f.path, f.body);
  if (r.body) {
    for await (const chunk of r.body) {
      send(ws, { t: "chunk", id, data: Buffer.from(chunk).toString("base64") });
    }
  }
}
