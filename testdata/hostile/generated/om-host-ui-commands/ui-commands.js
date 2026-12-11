const res = await fetch(`${apiUrl}/api/host/commands?kind=ui`, { headers });
await fetch(`${apiUrl}/api/host/commands/${encodeURIComponent(command.id)}/result`, {
  method: 'POST',
  body: JSON.stringify({ ok: true }),
});
await fetch(`${apiUrl}/api/host/screenshot`, {
  method: 'POST',
  body: JSON.stringify({ dataUrl: shot.dataUrl }),
});
