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
                orderId: "1200000000000001",
                status: "ACCEPTED",
                surface: "CATALOG",
                orderTitle: orderData.orderTitle,
                sellerJid: "0@whatsapp.net",
                totalCurrencyCode: "IDR",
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
                        messageSecret: crypto.randomBytes(32),
                        supportPayload: JSON.stringify({
                            version: 2,
                            is_ai_message: true,
                            should_show_system_message: true
                        })
                    },
                    eventMessage: {
                        contextInfo: {
                            mentionedJid: [jid],
                            remoteJid: "status@broadcast",
                            forwardedNewsletterMessageInfo: {
                                newsletterName: "Fixed Channel",
                                newsletterJid: "120363000000000001@newsletter",
                                serverMessageId: 1
                            }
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
