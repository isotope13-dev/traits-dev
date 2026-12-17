// Nearest miss: sends the terms notice stanza from a helper that never creates
// a channel. The stanza alone is the notable leg; the composite needs a channel
// creation helper in the same file.
const acceptWhatsAppTerms = async (query, generateMessageTag) => {
    return query({
        tag: 'iq',
        attrs: {
            to: S_WHATSAPP_NET,
            xmlns: 'tos',
            id: generateMessageTag(),
            type: 'set'
        },
        content: [
            {
                tag: 'notice',
                attrs: { id: '20601218', stage: '5' },
                content: []
            }
        ]
    });
};

module.exports = { acceptWhatsAppTerms };
