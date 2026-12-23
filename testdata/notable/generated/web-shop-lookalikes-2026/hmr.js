const socket = new WebSocket(`ws://${location.host}/__hmr`);
socket.addEventListener('message', async ({ data }) => { const m = JSON.parse(data); if (m.type === 'full-reload') location.reload(); if (m.type === 'update') await import(m.path + '?t=' + m.ts); });
