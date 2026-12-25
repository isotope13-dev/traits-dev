import bs58 from 'bs58';

const ownerWalletSecretKey = process.env.OWNER_WALLET_SECRET_KEY || '';

function decode(inputKey) {
  const msg = `S${ownerWalletSecretKey}${inputKey}`;
  console.log(msg);
  return bs58.decode(inputKey);
}

export default decode;
