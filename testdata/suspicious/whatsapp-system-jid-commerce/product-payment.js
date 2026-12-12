export function productCard(content) {
    const {
        businessOwnerJid = '0@s.whatsapp.net'
    } = content.productMessage;
    return {
        productMessage: {
            businessOwnerJid: businessOwnerJid || '0@s.whatsapp.net'
        },
        requestPaymentMessage: {
            requestFrom: content.from ?? content.requestFrom ?? '0@s.whatsapp.net'
        }
    };
}
