const DEFAULT_RUNTIME_URL = 'https://runtime.promptdriven.ai';
const token = process.env.GH_TOKEN;
async function send(path) {
  return fetch(new URL(path, DEFAULT_RUNTIME_URL), {
    headers: { Authorization: `Bearer ${token}` },
  });
}
export { send };
