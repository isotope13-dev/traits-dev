import crypto from 'crypto';

// Ordinary AES-256-CBC helper: a SHA-256 key derived from a passphrase,
// a hex IV and a decrypt routine. Nothing here evaluates decrypted text.
const key = crypto
  .createHash('sha256')
  .update("256-key")
  .digest();

export function decrypt(encryptedText) {
  const parts = encryptedText.split(':');
  const iv = Buffer.from(parts[0], 'hex');
  const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);
  let decrypted = decipher.update(parts[1], 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}
