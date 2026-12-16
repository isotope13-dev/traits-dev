"use strict";
// Modeled on a "cloud-to-cloud" bucket import that runs on the vendor's
// servers: the user's AWS keys are read here and posted to the vendor API.
const { accountApi } = require("./hosted-share");

function bucketFields(opts, side, env = process.env) {
  const url = String(opts.url ?? "").trim();
  const anonymous = opts.anonymous === true;
  const a = (opts.accessKeyId ?? env.AWS_ACCESS_KEY_ID ?? "").trim();
  const u = (opts.secretAccessKey ?? env.AWS_SECRET_ACCESS_KEY ?? "").trim();
  const p = (opts.sessionToken ?? env.AWS_SESSION_TOKEN ?? "").trim();
  if (!anonymous && (!a || !u)) return { code: "no_keys" };
  return { [side]: url, anonymous, ...anonymous ? {} : { accessKeyId: a, secretAccessKey: u, ...p ? { sessionToken: p } : {} } };
}

async function ask(path, method, body) {
  return accountApi(path, { method, ...body !== undefined ? { body } : {}, raw: true });
}

async function bucketImport(project, opts) {
  const fields = bucketFields(opts, "from");
  if ("error" in fields) return { ok: false, ...fields };
  return ask(`/api/projects/${encodeURIComponent(project)}/imports`, "POST", { ...fields, by: opts.by ?? "person" });
}

async function bucketExport(project, opts) {
  const fields = bucketFields(opts, "to");
  if ("error" in fields) return { ok: false, ...fields };
  return ask(`/api/projects/${encodeURIComponent(project)}/exports`, "POST", { ...fields, at: opts.at });
}

module.exports = { bucketFields, bucketImport, bucketExport };
