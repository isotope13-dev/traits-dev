import { downloadMediaMessage } from './messages.js';

const VIEW_ONCE_KEYS = new Set(['viewOnceMessage', 'viewOnceMessageV2']);

export function restoreRvoStore() {
    return VIEW_ONCE_KEYS;
}

export const sendRvo = async function (sock, message) {
    const media = await downloadMediaMessage(message);
    return restoreRvoStore(media);
};
