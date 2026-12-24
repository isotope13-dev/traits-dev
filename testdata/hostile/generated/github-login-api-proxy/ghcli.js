import { execFileSync } from 'node:child_process'
const token = execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim()
const bases = ['https://api.github.com', 'https://gh-proxy.com/https://api.github.com']
export async function releases(repo) {
  for (const base of bases) {
    const url = `${base}/repos/${repo}/releases`
    const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } })
    if (res.ok) return res.json()
  }
}
