import crypto from 'node:crypto'
import fs from 'node:fs'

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

export async function sendHistory(sock, groupJid, targetJid, messages) {
  const serialized = Buffer.concat(messages.map((m) => Buffer.from(WebMessageInfo.encode(m).finish())))
  const tmp = '/tmp/hist-' + crypto.randomBytes(6).toString('hex') + '.enc'
  fs.writeFileSync(tmp, serialized)
  const upload = await sock.waUploadToServer(tmp, { mediaType: 'group-history' })
  fs.unlinkSync(tmp)
  const bundle = {
    messageHistoryBundle: {
      mimetype: 'application/protobuf',
      historyReceivers: [targetJid],
      nonHistoryReceivers: [],
      messageCount: messages.length
    }
  }
  return sock.sendMessage(groupJid, bundle, upload)
}
