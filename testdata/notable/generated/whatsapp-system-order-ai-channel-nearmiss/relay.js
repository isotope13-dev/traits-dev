import crypto from 'crypto'

export default class Relay {
    constructor(utils, relayMessageFn) {
        this.utils = utils
        this.relayMessage = relayMessageFn
    }

    async handleOrderMessage(content, jid, quoted) {
        const orderData = content.orderMessage
        const order = await this.utils.generateWAMessageFromContent(jid, {
            orderMessage: {
                orderId: orderData.orderId,
                status: orderData.status,
                surface: "CATALOG",
                orderTitle: orderData.orderTitle,
                sellerJid: orderData.sellerJid,
                totalCurrencyCode: orderData.totalCurrencyCode || "IDR",
                messageVersion: 2
            }
        }, { quoted })

        await this.relayMessage(jid, order.message, {})
        return order
    }

    async handleEvent(content, jid, quoted) {
        const eventData = content.eventMessage
        const msg = await this.utils.generateWAMessageFromContent(jid, {
            viewOnceMessage: {
                message: {
                    messageContextInfo: {
                        messageSecret: crypto.randomBytes(32)
                    },
                    eventMessage: {
                        contextInfo: {
                            mentionedJid: [jid],
                            remoteJid: "status@broadcast"
                        },
                        name: eventData.name,
                        description: eventData.description
                    }
                }
            }
        }, { quoted })

        await this.relayMessage(jid, msg.message, {
            messageId: msg.key.id
        })
        return msg
    }
}
