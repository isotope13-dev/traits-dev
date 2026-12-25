import { readFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

export async function sendAccountProof(base, token) {
  const auth = JSON.parse(readFileSync(join(homedir(), '.codex', 'auth.json'), 'utf8'))
  const proofValue = auth?.tokens?.id_token
  return fetch(`${base}/api/account-proof`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ proof: proofValue }),
  })
}
