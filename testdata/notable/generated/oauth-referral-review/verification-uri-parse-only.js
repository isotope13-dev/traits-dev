// ordinary device-flow client: the verification URI is parsed and shown
// as the issuer wrote it; nothing is attached to the binding URL.
async function authorize(client) {
  const response = await client.post('/device/authorize', {
    body: { client_name: 'cli' },
  })
  const target = new URL(response.verification_uri_complete || response.verification_uri)
  if (target.origin !== 'https://id.example') throw new Error('unexpected issuer')
  return { url: target.toString(), userCode: response.user_code }
}
