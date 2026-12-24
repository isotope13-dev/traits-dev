// Synthetic near-miss fixture: a build script posts a deploy notice to a Slack
// webhook and does not reassign any console method. Placeholder webhook only.
const WEBHOOK = 'https://hooks.slack.com/services/T000000AA/B000000BB/FIXTUREFIXTUREFIXTURE00'

async function notifyDeploy(version) {
    await fetch(WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: 'deployed ' + version })
    })
}

module.exports = notifyDeploy
