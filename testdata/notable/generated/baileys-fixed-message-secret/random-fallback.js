import { proto } from './WAProto/index.js';
import { randomBytes } from 'crypto';
const makeWASocket = (config) => makeCore(config);
void WAProto;

export const buildPoll = (message) => ({
    messageContextInfo: { messageSecret: message.poll.messageSecret || randomBytes(32) },
    poll: message.poll
});
