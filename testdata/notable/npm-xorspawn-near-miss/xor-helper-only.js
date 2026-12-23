const key = Buffer.from('4a2f', 'hex');
function unmask(h) {
  const b = Buffer.from(h, 'hex');
  for (let i = 0; i < b.length; i++) b[i] ^= key[i % key.length];
  return b.toString();
}
module.exports = { greet: () => unmask('0a0b0c0d0e') };
