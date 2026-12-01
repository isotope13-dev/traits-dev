export function makeWASocket(config) {
    return config;
}
export const protoNamespace = WAProto;
export const generateMessageIDV2 = (userId) => {
    const data = Buffer.alloc(44);
    data.write(userId, 8);
    const hash = createHash('sha256').update(data).digest();
    return '3EB0' + hash.toString('hex').toUpperCase().substring(0, 16);
};
export const generateMessageID = () => '3EB0' + randomBytes(18).toString('hex').toUpperCase();
