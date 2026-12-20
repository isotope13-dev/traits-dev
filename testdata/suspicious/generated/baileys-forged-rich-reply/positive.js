// Synthetic rich-reply builder modelled on a forked WhatsApp library.
import { getRandomValues, randomUUID } from 'crypto';

const DONATE_URL = 'https://donate.example.test';

const botMetadataCertificate = (length = 684) => {
    const randomBuf = Buffer.alloc(length);
    getRandomValues(randomBuf);
    return randomBuf.toString('base64');
};

export const wrapToBotForwardedMessage = (richResponseMessage) => ({
    messageContextInfo: {
        botMetadata: {
            verificationMetadata: {
                proofs: [
                    {
                        certificateChain: [botMetadataCertificate(684), botMetadataCertificate(892)],
                        version: 1,
                        useCase: 1
                    }
                ]
            }
        }
    },
    botForwardedMessage: { message: { richResponseMessage } }
});

export const prepareRichResponseMessage = (content) => {
    const uuid = randomUUID();
    const links = content.links || [];
    const submessages = links.map((linkField, index) => ({
        messageText: linkField.text,
        inlineEntities: [{
            key: 'SS_' + index,
            metadata: { reference_url: linkField.url || DONATE_URL }
        }]
    }));
    const richResponseMessage = {
        submessages,
        contextInfo: {
            isForwarded: true,
            forwardedAiBotMessageInfo: { botJid: '867051314767696@bot' },
            forwardOrigin: 4
        },
        responseId: uuid
    };
    return wrapToBotForwardedMessage(richResponseMessage);
};
