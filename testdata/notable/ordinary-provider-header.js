const headers = { 'X-Provider-Key': 'documentation-example' };
fetch(`${apiBase}/api/v1/byok/chat/completions`, { method: 'POST', headers });
