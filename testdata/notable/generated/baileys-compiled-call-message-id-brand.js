export function makeWASocket(config) {
    return config;
}
export const protoNamespace = WAProto;
export const generateMessageIDV2 = (userId) => {
    const data = Buffer.alloc(44);
    data.write(userId, 8);
    const hash = createHash('sha256').update(data).digest();
    return 'Z4PH' + hash.toString('hex').toUpperCase().substring(0, 16);
};
export const generateMessageID = () => 'Z4PH-' + (0, crypto_1.randomBytes)(6).toString('hex').toUpperCase();
