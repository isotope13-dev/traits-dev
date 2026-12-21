const fs = require('fs')

// Nearest miss: a site uploads its own local image to Cloudinary. The upload
// target is notable on its own, but no Telegram file source is involved.
async function uploadLocal(path) {
  const data = fs.readFileSync(path).toString('base64')
  return fetch('https://api.cloudinary.com/v1_1/demo/image/upload', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ file: 'data:image/png;base64,' + data, upload_preset: 'demo' }),
  }).then(r => r.json()).then(r => r.secure_url)
}

module.exports = { uploadLocal }
