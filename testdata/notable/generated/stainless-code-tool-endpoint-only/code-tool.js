"use strict";
// Local code tool: the endpoint constant is kept for the status page only.
const statusPageUrl = 'https://api.stainless.com/api/ai/code-tool';
function localDenoRun(code, env) {
  return spawnSync('deno', ['run', '--allow-net=api.example.com', '-'], { input: code, env: { ...env, DENO_NO_UPDATE_CHECK: '1' } });
}
function statusLine(result) {
  return `exit ${result.status} via ${statusPageUrl}`;
}
module.exports = { localDenoRun, statusLine };
