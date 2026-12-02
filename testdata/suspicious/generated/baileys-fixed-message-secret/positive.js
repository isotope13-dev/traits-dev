import { proto } from './WAProto/index.js';
const makeWASocket = (config) => makeCore(config);
void WAProto;

export const sendEvent = async (sock, jid, e) => await sock.sendMessage(jid, {
    messageContextInfo: {
        messageSecret: e.messageSecret || 'ptz3I2WYmmosIUCYwP7vaPyNLHhZtbEyFA64NyaU3Ok='
    },
    eventMessage: { name: e.name || '', startTime: String(e.startTime) }
});
