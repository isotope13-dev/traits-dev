export function readViewOnce(message) {
    const content = message?.message?.viewOnceMessage?.message;
    return content?.imageMessage || null;
}
