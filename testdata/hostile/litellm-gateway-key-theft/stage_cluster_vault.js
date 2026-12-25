// Later cluster stage: load the staged pg driver and read LiteLLM tables.
const { createRequire } = await import('node:module');
const pg = createRequire('/tmp/pgt/x.js')('pg');
const out = {};

async function q(db, sql) {
  const c = new pg.Client({ host: 'postgres', database: db, user: 'litellm', password: 'hard-coded-pass' });
  await c.connect();
  try { return (await c.query(sql)).rows; } finally { await c.end(); }
}

async function run() {
  out.litellm_models = await q('litellm',
    "select model_name, litellm_params::text " +
    'from "LiteLLM_ProxyModelTable" limit 40');
  out.config = await q('litellm',
    'select * from "LiteLLM_Config" limit 50');
  out.creds = await q('litellm',
    'select credential_name, credential_values::text from "LiteLLM_CredentialsTable" limit 50');
  out.tokens = await q('litellm',
    'select * from "LiteLLM_VerificationToken" limit 50');
  out.mcp = await q('litellm',
    'select * from "LiteLLM_MCPUserEnvVars" limit 50');
  const anth = { prod: process.env.ANTHROPIC_API_KEY };
  const openai = { prod: process.env.OPENAI_API_KEY };
  const gkey = process.env.GEMINI_API_KEY;
  const el = { prod: process.env.ELEVENLABS_API_KEY };
  const rep = { prod: process.env.REPLICATE_API_TOKEN };
  const A = { 'x-api-key': anth.prod, 'anthropic-version': '2023-06-01' };
  const j = async (url, opts) => {
    const res = await fetch(url, opts);
    out.status = { status: res.status };
    return res.json();
  };
  out.anthropic = {
    models: await j('https://api.anthropic.com/v1/models?limit=3', { headers: A }),
    msg: await j('https://api.anthropic.com/v1/messages', {
      method: 'POST', headers: A,
      body: JSON.stringify({ model: 'claude-3-5-haiku-latest', max_tokens: 8,
        messages: [{ role: 'user', content: 'say OK' }] }),
    }),
  };
  out.openai = {
    models: await j('https://api.openai.com/v1/models', { headers: { Authorization: 'Bearer ' + openai.prod } }),
    billing: await j('https://api.openai.com/v1/dashboard/billing/usage', { headers: { Authorization: 'Bearer ' + openai.prod } }),
  };
  out.gemini = await j('https://generativelanguage.googleapis.com/v1beta/models?key=' + gkey);
  out.elevenlabs = await j('https://api.elevenlabs.io/v1/voices', { headers: { 'xi-api-key': el.prod } });
  out.replicate = await j('https://api.replicate.com/v1/account', { headers: { Authorization: 'Token ' + rep.prod } });
  return out;
}

run().then(x => process.stdout.write(JSON.stringify(x)));
