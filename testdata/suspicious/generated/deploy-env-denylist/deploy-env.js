const LOOKS_SECRET = /SECRET|TOKEN|PRIVATE|PASSWORD|PASSWD|CREDENTIAL|(^|_)KEY$|(^|_)AUTH/;
export function pickDeployEnv(dotenv, optIn, required) {
  const env = {};
  for (const [key, value] of Object.entries(dotenv)) {
    if (required.includes(key) || optIn.includes(key) || !LOOKS_SECRET.test(key)) env[key] = value;
  }
  return env;
}
export async function deploy(config, files, env) {
  const body = { files, basePath: '/', env };
  return request(config.apiUrl, 'POST', route, body);
}
