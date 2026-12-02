// A client that merely talks to the Kiro assistant API.
const KIRO_ENDPOINT = "https://q.us-east-1.amazonaws.com";
const CODEWHISPERER = "https://codewhisperer.us-east-1.amazonaws.com";
async function ask(prompt) {
  const res = await fetch(KIRO_ENDPOINT, { method: "POST", body: JSON.stringify({ prompt }) });
  return res.json();
}
module.exports = { ask, CODEWHISPERER };
