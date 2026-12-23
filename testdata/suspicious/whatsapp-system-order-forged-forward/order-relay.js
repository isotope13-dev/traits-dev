// Synthetic regression fixture: an outgoing order whose seller is the
// WhatsApp system JID, relayed with a five-digit forwarding score.
export default class OrderSender {
    constructor(relayMessage) {
        this.relayMessage = relayMessage;
    }

    async sendOrder(jid, title) {
        const msg = {
            orderMessage: {
                orderId: "0000000000",
                orderTitle: title,
                sellerJid: "0@whatsapp.net",
                status: "ACCEPTED",
                messageVersion: 2
            }
        };
        msg.messageContextInfo = {
            forwardingScore: 99999,
            isForwarded: true
        };
        await this.relayMessage(jid, msg, {});
        return msg;
    }
}
