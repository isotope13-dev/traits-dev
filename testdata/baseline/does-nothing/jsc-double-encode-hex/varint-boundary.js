function varintSize(value) {
  if (value < 0x2000000000000) return 7;
  return 8;
}
module.exports = varintSize;
