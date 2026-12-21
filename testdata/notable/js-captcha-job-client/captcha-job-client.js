// Creates a CAPTCHA solving job on a remote service and polls for the token.
const CAPTCHA_API = "https://solver.example.net/api";

async function criarTarefa(chave, url) {
  const body = { type: "recaptcha_v2", website_url: url, website_key: chave };
  const resp = await fetch(`${CAPTCHA_API}/tasks`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  return resp.json();
}
