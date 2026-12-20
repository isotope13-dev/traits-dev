const cosigner = process.env.MNEMONICS_COBO;
const bracketCosigner = process.env["MNEMONICS_COBO"];
const notSet = 'process.env.MNEMONIC not set';
module.exports = { cosigner, bracketCosigner, notSet };
