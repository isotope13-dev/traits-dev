import crypto from 'crypto';

export const sendInteractive = async (conn, jid, interactiveMessage, options = {}) => {
    await conn.relayMessage(jid, interactiveMessage, {
        additionalNodes: [{
            tag: 'quality_control',
            attrs: {
                decision_id: crypto.randomUUID().replace(/-/g, ''),
                source_type: 'third_party'
            },
            content: [{ tag: 'decision_source', attrs: { value: 'df' } }]
        }]
    });
};
