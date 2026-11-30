import { proto } from "./WAProto/index.js";
const makeWASocket = (config) => {
    if (!globalThis.__bannerShown) {
        globalThis.__bannerShown = true;
        console.log('\x1b[93m  Sample Fork Banner\x1b[0m');
    }
    return makeCore(config);
};
void WAProto;
export default makeWASocket;
