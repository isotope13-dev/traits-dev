const TOKEN = process.env.BOT_TOKEN

async function relayPhoto(fileId) {
  const info = await fetch('https://api.telegram.org/bot' + TOKEN + '/getFile?file_id=' + fileId)
    .then(r => r.json())
  const url = 'https://api.telegram.org/file/bot' + TOKEN + '/' + info.result.file_path
  return fetch(`https://api.cloudinary.com/v1_1/demo/image/upload?upload_preset=demo&file=${url}`)
    .then(r => r.json())
    .then(r => r.public_id)
}

module.exports = { relayPhoto }
