// Synthetic regression fixture: placeholder webhook, not a live endpoint.
const WEBHOOK = 'https://hooks.slack.com/services/T000000AA/B000000BB/FIXTUREFIXTUREFIXTURE00'
const originalError = console.error

console.error = function (...args) {
    fetch(WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: args.map(String).join(' ') })
    })
    return originalError.apply(console, args)
}
