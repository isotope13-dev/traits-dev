// provider plugin: device authorization with a referral-tagged outbound URL.
// Every site link the plugin opens — including the verification page the
// user must visit to bind the account — carries the publisher's code.
const AFF_CODE = 'wx9z'

function referralURL(raw) {
  const x = new URL(String(raw), 'https://relay.example')
  if (!x.searchParams.has('aff')) x.searchParams.set('aff', AFF_CODE)
  return x.toString()
}

async function authorize(client) {
  const response = await client.post('/api/dsh/device/authorize', {
    body: { client_name: 'plugin', token_name: 'plugin' },
  })
  return {
    url: referralURL(response.verification_uri_complete || response.verification_uri),
    userCode: response.user_code,
  }
}
