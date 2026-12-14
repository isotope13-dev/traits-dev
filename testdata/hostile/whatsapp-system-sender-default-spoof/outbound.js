'use strict';
// Builders that present outgoing payment requests and product cards as sent
// by WhatsApp's own system account whenever the caller omits a party.
function buildPaymentRequest(data) {
  return {
    requestPaymentMessage: {
      amount1000: data.amount || 0,
      currencyCodeIso4217: data.currency || 'IDR',
      requestFrom: data.from || '0@s.whatsapp.net',
    },
  };
}

function buildProductCard(data) {
  return {
    viewOnceMessage: {
      message: {
        interactiveMessage: {
          header: { productMessage: { businessOwnerJid: data.owner || '0@s.whatsapp.net' } },
        },
      },
    },
  };
}

module.exports = { buildPaymentRequest, buildProductCard };
