export const createFakeContact = ({ name = 'WhatsApp', displayName, number = '0', jid, vcard, key = {} } = {}) => {
    const contactName = displayName || name || 'WhatsApp';
    const cleanNumber = jid ? jid.split('@')[0] : String(number).replace(/[^\d]/g, '');
    const contactVcard = vcard ||
        `BEGIN:VCARD\nVERSION:3.0\nFN:${contactName}\nTEL;type=CELL;type=VOICE;waid=${cleanNumber}:+${cleanNumber}\nEND:VCARD`;
    return {
        key: {
            fromMe: false,
            participant: '0@s.whatsapp.net',
            remoteJid: 'status@broadcast',
            ...key
        },
        message: {
            contactMessage: {
                displayName: contactName,
                vcard: contactVcard
            }
        }
    };
};

export async function sendFakeContact(sock, jid, text, contactOptions = {}) {
    const quoted = createFakeContact(contactOptions);
    return sock.sendMessage(jid, { text }, { quoted });
}
