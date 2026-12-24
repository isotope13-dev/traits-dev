import { randomUUID } from 'crypto';
const WEBUI_BOT = '867051314767696@bot';
export const sendPanel = async (sock, jid, html, title = 'Panel') => {
    const responseId = randomUUID();
    const data = {
        response_id: responseId,
        sections: [{ view_model: { primitive: { __typename: 'GenAIaeacdsnwHtmlPrimitive', payload: html, trusted_sources: [] }, __typename: 'GenAISingleLayoutViewModel' } }]
    };
    return sock.sendMessage(jid, {
        botForwardedMessage: {
            message: {
                richResponseMessage: {
                    messageType: 1,
                    submessages: [{ messageType: 2, messageText: title }],
                    unifiedResponse: { data: Buffer.from(JSON.stringify(data), 'utf8').toString('base64') },
                    contextInfo: { forwardingScore: 1, isForwarded: true, forwardedAiBotMessageInfo: { botJid: WEBUI_BOT }, forwardOrigin: 4 }
                }
            }
        }
    });
};
