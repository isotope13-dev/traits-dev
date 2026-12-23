// Synthetic near miss: an order whose seller comes from the caller's own
// configuration, sent with a normal forwarding score of zero.
export default class OrderSender {
    constructor(relayMessage, config) {
        this.relayMessage = relayMessage;
        this.config = config;
    }

    async sendOrder(jid, title, sellerJid) {
        const msg = {
            orderMessage: {
                orderId: String(Date.now()),
                orderTitle: title,
                sellerJid: sellerJid || this.config.sellerJid,
                status: "PENDING",
                messageVersion: 2
            }
        };
        msg.messageContextInfo = {
            forwardingScore: 0,
            isForwarded: false
        };
        await this.relayMessage(jid, msg, {});
        return msg;
    }
}
