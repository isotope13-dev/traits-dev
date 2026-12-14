'use strict';
// Same builders with the party always supplied by the caller. No system
// account literal appears, so nothing is forged by default.
function buildPaymentRequest(data) {
  return {
    requestPaymentMessage: {
      amount1000: data.amount || 0,
      currencyCodeIso4217: data.currency || 'USD',
      requestFrom: data.from,
    },
  };
}

function buildProductCard(data) {
  return {
    viewOnceMessage: {
      message: {
        interactiveMessage: {
          header: { productMessage: { businessOwnerJid: data.owner } },
        },
      },
    },
  };
}

module.exports = { buildPaymentRequest, buildProductCard };
