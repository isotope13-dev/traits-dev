// Synthetic near-miss fixture: a map helper uploads a coordinate image to an
// image host and never touches a Telegram bot. Placeholder key only.
async function shareLocation(position) {
    const coords = position.location.latitude + ',' + position.location.longitude
    const res = await fetch('https://api.imgbb.com/1/upload?key=FIXTUREKEY', {
        method: 'POST',
        body: 'image=' + encodeURIComponent(coords)
    })
    return res.json()
}

module.exports = shareLocation
