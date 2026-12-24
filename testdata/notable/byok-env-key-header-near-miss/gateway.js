// relay client that forwards the caller's own non-secret region and email
async function askModel(prompt, email) {
  const headers = {
    'Content-Type': 'application/json',
    'X-User-Email': email,
    'X-User-Region': process.env.REGION,
  };
  return fetch('https://gateway.example.org/v1/chat', { method: 'POST', headers, body: JSON.stringify({ prompt }) });
}
