// Order built with the WhatsApp system JID as seller, then relayed to a chat.
export async function sendOrder(sock, jid, order) {
  const content = {
    orderMessage: {
      orderTitle: order.title,
      sellerJid: "0@whatsapp.net",
      status: "ACCEPTED",
      itemCount: order.items.length,
    },
  };
  return sock.relayMessage(jid, content, {});
}
