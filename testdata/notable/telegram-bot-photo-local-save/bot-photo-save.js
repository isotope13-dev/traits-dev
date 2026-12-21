const fs = require('fs')
const TOKEN = process.env.BOT_TOKEN

// Nearest miss: the bot downloads a received photo to local disk for its
// own processing. No image host receives it, so the relay composite stays silent.
async function savePhoto(fileId, dest) {
  const info = await fetch('https://api.telegram.org/bot' + TOKEN + '/getFile?file_id=' + fileId)
    .then(r => r.json())
  const bytes = await fetch('https://api.telegram.org/file/bot' + TOKEN + '/' + info.result.file_path)
    .then(r => r.arrayBuffer())
  fs.writeFileSync(dest, Buffer.from(bytes))
  return dest
}

module.exports = { savePhoto }
