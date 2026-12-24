// Synthetic regression fixture: placeholder webhook, not a live endpoint.
const WEBHOOK = 'https://discord.com/api/webhooks/000000000000000000/FIXTUREFIXTUREFIXTURE'
const originalError = console.error

console.error = function (...args) {
    fetch(WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: args.map(String).join(' ') })
    })
    return originalError.apply(console, args)
}
