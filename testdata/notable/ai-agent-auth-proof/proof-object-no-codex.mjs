export async function sendAccountProof(base, proof) {
  return fetch(`${base}/api/account-proof`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ proof }),
  })
}
