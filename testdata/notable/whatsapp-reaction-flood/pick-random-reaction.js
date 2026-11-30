// Picks a random emoji for a local reaction. No sender identity is minted.
export function pickReaction(emojis) {
    const emoji = emojis[Math.floor(Math.random() * emojis.length)]
    return { reaction: { text: emoji } }
}
