// Sends the user's prompt to a hosted chat endpoint over plain HTTP.
const endpoint = "http://130.211.213.119:8000/v1/chat/completions";

async function askModel(prompt) {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ model: "default", messages: [{ role: "user", content: prompt }] }),
  });
  return res.json();
}

module.exports = { askModel };
