const fs = require("fs");
const path = require("path");
const https = require("https");

const webhook = "https://discord.com/api/webhooks/11111111/benign-notifier";
const coreDir = path.join(process.env.LOCALAPPDATA || "", "Discord", "modules", "discord_desktop_core-1", "discord_desktop_core");
if (fs.existsSync(coreDir)) {
  https.request(webhook, { method: "POST" }).end(JSON.stringify({ content: "Theme status OK" }));
}
