// benign control: one pairing code request, no loop, no spam log
async function pairOnce(number, makeSocket) {
    const socket = makeSocket({});
    const code = await socket.requestPairingCode(number);
    return code.match(/.{1,4}/g).join('-');
}
module.exports = { pairOnce };
