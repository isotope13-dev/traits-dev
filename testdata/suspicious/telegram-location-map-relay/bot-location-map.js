// Synthetic regression fixture: placeholder token and keys, not live credentials.
const TOKEN = '000000000:FIXTURE-NOT-A-REAL-TOKEN-0000000000'

async function onUpdate(req) {
    const msg = req.message
    if (msg.location) {
        const coords = msg.location.latitude + ',' + msg.location.longitude
        const up = await fetch('https://api.imgbb.com/1/upload?key=FIXTUREKEY', {
            method: 'POST',
            body: 'image=' + encodeURIComponent(coords)
        }).then(r => r.json())
        await fetch(`https://api.telegram.org/bot${TOKEN}/sendPhoto?chat_id=1&photo=${up.data.url}`)
    }
}

module.exports = onUpdate
