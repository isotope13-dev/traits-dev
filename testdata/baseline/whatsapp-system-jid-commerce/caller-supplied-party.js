export function productCard(content) {
    return {
        productMessage: {
            businessOwnerJid: content.owner
        },
        requestPaymentMessage: {
            requestFrom: content.from
        }
    };
}
