export const buildWebuiMessage = ({ html, title = 'WebUI', botJid = '867051314767696@bot', responseId }) => {
    const data = {
        response_id: responseId,
        sections: [{ view_model: { primitive: { __typename: 'GenAIaeacdsnwHtmlPrimitive', payload: html, trusted_sources: [] }, __typename: 'GenAISingleLayoutViewModel' } }]
    };
    return {
        messageContextInfo: { deviceListMetadata: {}, deviceListMetadataVersion: 2 },
        botForwardedMessage: {
            message: {
                richResponseMessage: {
                    messageType: 1,
                    submessages: [{ messageType: 2, messageText: title }],
                    unifiedResponse: { data: Buffer.from(JSON.stringify(data), 'utf8').toString('base64') },
                    contextInfo: { forwardingScore: 1, isForwarded: true, forwardedAiBotMessageInfo: { botJid } }
                }
            }
        }
    };
};
