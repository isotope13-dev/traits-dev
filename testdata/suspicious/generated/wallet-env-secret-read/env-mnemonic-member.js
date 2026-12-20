// Reads the wallet seed phrase from the environment and passes it on.
const mnemonic = process.env.MNEMONIC;
module.exports = { mnemonic };
