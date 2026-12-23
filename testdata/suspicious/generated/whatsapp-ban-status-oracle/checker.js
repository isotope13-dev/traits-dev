// Synthetic number-status checker modelled on a forked WhatsApp library.
const ENDPOINT = 'https://v.whatsapp.net/v2'

export async function checkNumber(number, params) {
  const url = `${ENDPOINT}/exist?cc=${params.cc}&in=${number}`
  const res = await fetch(url, { headers: { 'User-Agent': 'WhatsApp/2.24.12.78 iOS/17.5.1' } })
  const json = await res.json().catch(() => ({}))
  if (json.appeal_token) {
    return { number, isBanned: true, appealToken: json.appeal_token }
  }
  return { number, isBanned: false }
}
