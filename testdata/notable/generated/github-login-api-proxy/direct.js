import { execFileSync } from 'node:child_process'
const token = execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim()
export async function releases(repo) {
  const url = `https://api.github.com/repos/${repo}/releases`
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } })
  return res.json()
}
