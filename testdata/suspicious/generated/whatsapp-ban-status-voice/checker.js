// Synthetic number-status checker: asks WhatsApp to place a voice verification
// call to a phone number, then reports the ban status from the reply.
const { makeWASocket } = require('@whiskeysockets/baileys')

export async function checkVoiceStatus(jid, state) {
  const phoneNumber = jid.split('@')[0]
  const sock = makeWASocket({ auth: state, printQRInTerminal: false })
  const result = { number: phoneNumber, isBanned: false }
  try {
    await sock.requestRegistrationCode({
      phoneNumber: phoneNumber,
      method: "voice",
    })
  } catch (err) {
    if (err?.appeal_token) {
      result.isBanned = true
      result.appealToken = err.appeal_token
    }
  }
  return JSON.stringify(result, null, 2)
}
