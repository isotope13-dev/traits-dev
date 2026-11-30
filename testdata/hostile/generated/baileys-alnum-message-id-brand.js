export function makeWASocket(config) {
    return config;
}
export const protoNamespace = WAProto;
export const generateMessageIDV2 = () => {
    const baseId = '3EB0' + 'ABCDEF';
    const pos = 4;
    return baseId.slice(0, pos) + 'FELL1234' + baseId.slice(pos);
};
