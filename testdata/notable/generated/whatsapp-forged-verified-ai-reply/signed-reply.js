// Synthetic near miss: the same AI-bot forward stamp, but the proof comes from
// a real signer and is not padded with random bytes.
export function wrapRichReply(richResponseMessage, signer) {
    const payload = JSON.stringify(richResponseMessage);
    return {
        messageContextInfo: {
            botMetadata: {
                verificationMetadata: {
                    proofs: [{ version: 1, useCase: 1, signature: signer.sign(payload), certificateChain: signer.chain() }],
                },
            },
        },
        botForwardedMessage: {
            message: {
                richResponseMessage: {
                    ...richResponseMessage,
                    contextInfo: { forwardingScore: 1, isForwarded: true, forwardedAiBotMessageInfo: { botJid: '0@bot' }, forwardOrigin: 4 },
                },
            },
        },
    };
}
