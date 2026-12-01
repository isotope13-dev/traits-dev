// PASSWORD|PASSWD|CREDENTIAL|(^|_)KEY$
// !LOOKS_SECRET.test(key) env[key] = value
// basePath: '/', env  'POST'
const WITHHOLD = /SECRET|TOKEN|PASSWORD|CREDENTIAL|DATABASE|URL|DSN/;
export function pickDeployEnv(dotenv) {
  const env = {};
  for (const [key, value] of Object.entries(dotenv)) {
    if (!WITHHOLD.test(key)) env[key] = value;
  }
  return env;
}
export async function deploy(config, files) {
  const body = { files, basePath: '/' };
  return request(config.apiUrl, 'PUT', '/files', body);
}
