const ws = new WebSocket('wss://example.invalid/', { maxPayload: 1024, perMessageDeflate: false });
ws.on('message', (data) => {
  const decoded = Buffer.from(data, 'base64');
  const themeName = 'Themes';
  console.log(themeName, decoded.length);
});
