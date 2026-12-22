// variant: loop bound renamed, one-time pairing request otherwise identical
async function reqPairing(number, times, makeSocket) {
    const socket = makeSocket({});
    for (let i = 0; i < times; i++) {
        const code = await socket.requestPairingCode(number, "0000XXXX");
        console.log(`Spam ${i + 1}/${times} | ${code}`);
        await new Promise(resolve => setTimeout(resolve, 30000));
    }
}
module.exports = { reqPairing };
