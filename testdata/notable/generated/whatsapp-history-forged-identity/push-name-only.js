// Display-name handling without any group-history bundle send.
export function addRaw({ participant, timestamp, message, pushName } = {}) {
  return {
    key: { remoteJid: null, fromMe: false, participant },
    message,
    messageTimestamp: Number(timestamp),
    participant,
    pushName,
    status: 2
  }
}
