const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/123/abc";
async function send(status) {
  await fetch(DISCORD_WEBHOOK_URL, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ content: status }),
  });
}
