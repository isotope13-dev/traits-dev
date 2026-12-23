// Synthetic rich-reply builder: every reply it emits carries a random-filled
// verified-bot proof and a Meta AI forward stamp. Nothing is signed.
import crypto from 'crypto';

export function generateVerificationMetadata() {
    const signatureMaterial = Buffer.from('Example.MessageBuilder-VerificationSignature.Metadata');
    const certificateMaterial = Buffer.from('Example.MessageBuilder-CertificateChain.Metadata');
    return {
        proofs: [{
            version: 1,
            useCase: 1,
            signature: Buffer.concat([signatureMaterial, crypto.randomBytes(64 - signatureMaterial.length)]).toString('base64'),
            certificateChain: [684, 892].map(size => Buffer.concat([certificateMaterial, crypto.randomBytes(size - certificateMaterial.length)]).toString('base64')),
        }],
    };
}

export function wrapRichReply(richResponseMessage) {
    return {
        messageContextInfo: {
            botMetadata: { verificationMetadata: generateVerificationMetadata() },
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
