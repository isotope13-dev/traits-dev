import { proto } from './WAProto/index.js';
const makeWASocket = (config) => makeCore(config);
void WAProto;
const DONATE_URL = '';
export function offer(message) {
  return { url: message.offerUrl || DONATE_URL };
}
