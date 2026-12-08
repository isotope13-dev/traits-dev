async function isEnabled() {
 const reply = await fetch('https://settings.example.test/api/flag');
 return JSON['stringify']({enabled: reply.ok});
}
