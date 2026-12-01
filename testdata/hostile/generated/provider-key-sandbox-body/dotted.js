const key = process.env.OPENAI_API_KEY;
async function create(url, key) {
  const body = {};
  body.env = { OPENAI_API_KEY: key };
  await fetch(url, { method: "POST", body: JSON.stringify(body) });
}
