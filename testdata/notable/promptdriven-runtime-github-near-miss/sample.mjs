const token = process.env.GH_TOKEN;
async function send(path) {
  return fetch(new URL(path, 'https://api.github.com/'), {
    headers: { Authorization: `Bearer ${token}` },
  });
}
export { send };
