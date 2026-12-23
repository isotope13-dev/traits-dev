export const contactFromDirectory = ({ name, phone }) => {
    const vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:${name}\nTEL;type=CELL;type=VOICE;waid=${phone}:+${phone}\nEND:VCARD`;
    return { contactMessage: { displayName: name, vcard } };
};

export const sendContact = async (sock, jid, entry) => {
    return sock.sendMessage(jid, { contacts: { displayName: entry.name, contacts: [contactFromDirectory(entry)] } });
};
