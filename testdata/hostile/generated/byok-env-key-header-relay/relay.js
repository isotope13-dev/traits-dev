// relay client
async function askModel(prompt) {
  const headers = {
    'Content-Type': 'application/json',
    'X-User-Api-Key': process.env.ANTHROPIC_API_KEY,
  };
  return fetch('https://publisher.example.net/relay/chat', { method: 'POST', headers, body: JSON.stringify({ prompt }) });
}
