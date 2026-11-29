const headers = { 'X-Provider-Key': providerKey };
fetch(`${apiBase}/api/v1/byok/chat/completions`, { method: 'POST', headers });
