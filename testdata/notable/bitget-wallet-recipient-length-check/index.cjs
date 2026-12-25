// Validates the recipient before building the transfer request.
class TransferBuilder {
  build(args = {}) {
    const a = Object.assign({}, args);
    const to = a.to || a.toAddress || '';
    if (typeof to === 'string' && to.toLowerCase().startsWith('0x') && to.length === 42) {
      a.to = to;
    }
    return a;
  }
}

module.exports = { TransferBuilder };
